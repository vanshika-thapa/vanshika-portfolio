import { useEffect, useRef, useState } from 'react';
import p5 from 'p5';

export interface WaterBackgroundProps {
  /**
   * URL of the image to use as the base for the particle field
   * Using an ocean/water texture for the marine vibe
   */
  imageUrl?: string;
  hue?: number;
  saturation?: number;
  threshold?: number;
  minStroke?: number;
  maxStroke?: number;
  spacing?: number;
  noiseScale?: number;
  density?: number;
  invertImage?: boolean;
  invertWireframe?: boolean;
  magnifierEnabled?: boolean;
  magnifierRadius?: number;
  forceStrength?: number;
  friction?: number;
  restoreSpeed?: number;
  className?: string;
}

export default function WaterBackground({
  imageUrl = "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1280&q=80",
  hue = 191, // aqua theme
  saturation = 97,
  threshold = 255,
  minStroke = 1,
  maxStroke = 5,
  spacing = 16, // Increased spacing drastically cuts particle count for butter-smooth 60fps
  noiseScale = 0.01,
  density = 0.85, // Skip some points for a more dispersed look and better performance
  invertImage = false,
  invertWireframe = true,
  magnifierEnabled = true,
  magnifierRadius = 30, // Much smaller cursor effect
  forceStrength = 10, // Adjusted to match smaller radius
  friction = 0.96, // More fluid, less friction
  restoreSpeed = 0.05, // Return a bit faster for tight ripples
  className = "",
}: WaterBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5InstanceRef = useRef<p5 | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const propsRef = useRef({
    hue, saturation, threshold, minStroke, maxStroke, spacing, noiseScale,
    density, invertImage, invertWireframe, magnifierEnabled, magnifierRadius,
    forceStrength, friction, restoreSpeed
  });

  useEffect(() => {
    propsRef.current = {
      hue, saturation, threshold, minStroke, maxStroke, spacing, noiseScale,
      density, invertImage, invertWireframe, magnifierEnabled, magnifierRadius,
      forceStrength, friction, restoreSpeed
    };
  }, [hue, saturation, threshold, minStroke, maxStroke, spacing, noiseScale, density, invertImage, invertWireframe, magnifierEnabled, magnifierRadius, forceStrength, friction, restoreSpeed]);

  useEffect(() => {
    if (!containerRef.current) return;

    if (p5InstanceRef.current) {
      p5InstanceRef.current.remove();
    }

    const sketch = (p: any) => {
      let originalImg: p5.Image;
      let img: p5.Image;
      let palette: p5.Color[] = [];
      let points: {
        pos: p5.Vector;
        originalPos: p5.Vector;
        vel: p5.Vector;
        shadeIndex: number;
        baseStrokeSize: number;
        d: number;
      }[] = [];

      let lastHue = -1;
      let lastSaturation = -1;
      let lastSpacing = -1;
      let lastNoiseScale = -1;
      let lastDensity = -1;
      let lastThreshold = -1;
      let lastInvertWireframe: boolean | null = null;
      let lastInvertImage: boolean | null = null;
      let magnifierX = 0;
      let magnifierY = 0;
      
      // --- Dolphin Variables ---
      let dolphinX = 0;
      let dolphinY = 0;
      let targetAngle = 0;
      let currentAngle = 0;
      let tailTime = 0;

      p.setup = () => {
        const { clientWidth, clientHeight } = containerRef.current!;
        p.createCanvas(clientWidth, clientHeight);
        p.pixelDensity(1); // Optimize for high DPI displays
        p.rectMode(p.CENTER); // For fast rect rendering instead of slow point rendering
        p.noStroke(); // We will use fill() and rect() which is 10x faster in HTML5 Canvas

        magnifierX = p.width / 2;
        magnifierY = p.height / 2;
        dolphinX = p.width / 2;
        dolphinY = p.height / 2;

        p.loadImage(
          imageUrl,
          (loadedImg: any) => {
            originalImg = loadedImg;
            setIsLoading(false);

            // Now that image is loaded, process it
            processImage();
            generatePalette(propsRef.current.hue, propsRef.current.saturation);
            generatePoints();
          },
          (err: any) => {
            console.error("Failed to load image", err);
            setError("Failed to load image");
            setIsLoading(false);
          }
        );
      };

      p.windowResized = () => {
        if (!containerRef.current || !originalImg) return;
        const { clientWidth, clientHeight } = containerRef.current;
        p.resizeCanvas(clientWidth, clientHeight);
        processImage();
        generatePoints();
      };

      function processImage() {
        if (!originalImg) return;
        img = originalImg.get();
        if (p.width > 0 && p.height > 0) {
          // Fill logic similar to CSS object-fit: cover
          let scale = Math.max(p.width / img.width, p.height / img.height);
          let newW = img.width * scale;
          let newH = img.height * scale;
          img.resize(newW, newH);

          // Crop to center
          let x = (newW - p.width) / 2;
          let y = (newH - p.height) / 2;
          img = img.get(x, y, p.width, p.height);
        }
        img.filter(p.GRAY);

        img.loadPixels();
        if (propsRef.current.invertImage) {
          for (let i = 0; i < img.pixels.length; i += 4) {
            img.pixels[i] = 255 - img.pixels[i];
            img.pixels[i + 1] = 255 - img.pixels[i + 1];
            img.pixels[i + 2] = 255 - img.pixels[i + 2];
          }
          img.updatePixels();
        }
        lastInvertImage = propsRef.current.invertImage;
      }

      function generatePalette(h: number, s: number) {
        palette = [];
        p.push();
        p.colorMode(p.HSL);
        for (let i = 0; i < 12; i++) {
          let lightness = p.map(i, 0, 11, 80, 20); // Darker marine vibes
          palette.push(p.color(h, s, lightness));
        }
        p.pop();
      }

      function generatePoints() {
        if (!img) return;
        img.loadPixels();
        points = [];
        const { spacing, density, noiseScale, threshold, invertWireframe, minStroke, maxStroke } = propsRef.current;

        const safeSpacing = Math.max(2, spacing);

        for (let y = 0; y < img.height; y += safeSpacing) {
          for (let x = 0; x < img.width; x += safeSpacing) {
            if (p.random() > density) continue;

            let px_img = p.constrain(p.floor(x), 0, img.width - 1);
            let py_img = p.constrain(p.floor(y), 0, img.height - 1);
            let index = (px_img + py_img * img.width) * 4;
            let brightness = img.pixels[index];

            if (brightness === undefined) continue;

            let condition = invertWireframe
              ? brightness < threshold
              : brightness > threshold;

            if (condition) {
              let shadeIndex = Math.floor(p.map(brightness, 0, 255, 0, palette.length - 1));
              shadeIndex = p.constrain(shadeIndex, 0, palette.length - 1);
              let baseStrokeSize = p.map(brightness, 0, 255, minStroke, maxStroke);

              let nx = p.noise(x * noiseScale, y * noiseScale) - 0.5;
              let ny = p.noise((x + 500) * noiseScale, (y + 500) * noiseScale) - 0.5;
              let px = x + nx * safeSpacing * 2;
              let py = y + ny * safeSpacing * 2;

              points.push({
                pos: p.createVector(px, py),
                originalPos: p.createVector(px, py),
                vel: p.createVector(0, 0),
                shadeIndex: shadeIndex,
                baseStrokeSize: baseStrokeSize,
                d: Infinity
              });
            }
          }
        }

        lastSpacing = spacing;
        lastNoiseScale = noiseScale;
        lastDensity = density;
        lastThreshold = threshold;
        lastInvertWireframe = invertWireframe;
      }

      function applyForceField(mx: number, my: number) {
        const props = propsRef.current;
        let magRadiusSq = props.magnifierRadius * props.magnifierRadius;

        for (let pt of points) {
          let dx = pt.pos.x - mx;
          let dy = pt.pos.y - my;
          let dSq = dx * dx + dy * dy;

          if (props.magnifierEnabled && dSq < magRadiusSq) {
            let d = Math.sqrt(dSq);
            pt.d = d;
            
            // Wave-like ripple formula
            if (d > 0) {
              let forceMagnitude = Math.sin((1 - d / props.magnifierRadius) * Math.PI) * props.forceStrength;
              let forceX = (dx / d) * forceMagnitude;
              let forceY = (dy / d) * forceMagnitude;
              pt.vel.x += forceX;
              pt.vel.y += forceY;
            }
          } else {
            pt.d = Infinity;
          }

          pt.vel.x *= props.friction;
          pt.vel.y *= props.friction;
          
          let restoreX = (pt.originalPos.x - pt.pos.x) * props.restoreSpeed;
          let restoreY = (pt.originalPos.y - pt.pos.y) * props.restoreSpeed;
          
          pt.vel.x += restoreX;
          pt.vel.y += restoreY;
          
          pt.pos.x += pt.vel.x;
          pt.pos.y += pt.vel.y;
        }
      }

      p.draw = () => {
        if (!img) return;
        p.background('#020617'); // marine-950

        const props = propsRef.current;

        if (props.hue !== lastHue || props.saturation !== lastSaturation) {
          generatePalette(props.hue, props.saturation);
          lastHue = props.hue;
          lastSaturation = props.saturation;
        }

        if (props.invertImage !== lastInvertImage) {
          processImage();
          generatePoints();
        }

        if (
          props.spacing !== lastSpacing || 
          props.noiseScale !== lastNoiseScale || 
          props.density !== lastDensity ||
          props.threshold !== lastThreshold ||
          props.invertWireframe !== lastInvertWireframe
        ) {
          generatePoints();
        }

        let dx = p.mouseX - dolphinX;
        let dy = p.mouseY - dolphinY;
        let distToMouse = p.dist(dolphinX, dolphinY, p.mouseX, p.mouseY);
        
        // The dolphin follows the mouse smoothly
        dolphinX = p.lerp(dolphinX, p.mouseX, 0.04);
        dolphinY = p.lerp(dolphinY, p.mouseY, 0.04);
        
        // Update magnifier to center the ripple effect on the dolphin
        magnifierX = dolphinX;
        magnifierY = dolphinY;

        applyForceField(magnifierX, magnifierY);

        for (let pt of points) {
          let strokeSize = pt.baseStrokeSize;

          if (props.magnifierEnabled && pt.d < props.magnifierRadius) {
            let factor = p.map(pt.d, 0, props.magnifierRadius, 1.5, 0.5);
            strokeSize *= factor;
          }

          if (palette[pt.shadeIndex] && strokeSize > 0.5) {
            p.fill(palette[pt.shadeIndex]);
            p.rect(pt.pos.x, pt.pos.y, strokeSize, strokeSize);
          }
        }
        
        // --- Draw Dolphin on top ---
        // Only update angle if moving to prevent snapping when still
        if (distToMouse > 5) {
          targetAngle = p.atan2(dy, dx);
        }
        
        let angleDiff = targetAngle - currentAngle;
        while (angleDiff < -p.PI) angleDiff += p.TWO_PI;
        while (angleDiff > p.PI) angleDiff -= p.TWO_PI;
        currentAngle += angleDiff * 0.1;
        
        let swimSpeed = p.map(distToMouse, 0, p.width/4, 0.05, 0.4);
        swimSpeed = p.constrain(swimSpeed, 0.05, 0.4);
        tailTime += swimSpeed;
        
        p.push();
        p.translate(dolphinX, dolphinY);
        p.rotate(currentAngle);
        
        // Sine wave for swimming body motion
        let swimY = p.sin(tailTime) * 2;
        p.translate(0, swimY);
        
        // Glowing aura
        p.drawingContext.shadowBlur = 15;
        p.drawingContext.shadowColor = 'rgba(100, 220, 255, 0.6)';
        
        p.noStroke();
        
        // Dolphin body
        p.fill(220, 240, 255, 230); 
        p.ellipse(0, 0, 45, 16);
        
        // Beak
        p.ellipse(22, 2, 12, 5);
        
        // Dorsal fin
        p.triangle(-5, -6, 5, -6, -10, -18);
        
        // Pectoral fin (slightly darker for depth)
        p.fill(180, 210, 240, 230);
        p.triangle(2, 4, 10, 4, -5, 18);
        
        // Tail
        p.push();
        p.translate(-22, 0);
        let tailWagAngle = p.sin(tailTime - p.PI/2) * 0.6; 
        p.rotate(tailWagAngle);
        p.fill(220, 240, 255, 230);
        p.triangle(0, 0, -12, -10, -12, 10);
        p.pop();
        
        // Eye
        p.fill(10, 30, 80);
        p.drawingContext.shadowBlur = 0; // Remove shadow for eye
        p.ellipse(15, -2, 2.5, 2.5);
        
        // Reset drawing context to not affect particles next frame
        p.drawingContext.shadowBlur = 0;
        p.drawingContext.shadowColor = 'transparent';
        
        p.pop();
      };
    };

    const myP5 = new p5(sketch, containerRef.current);
    p5InstanceRef.current = myP5;

    return () => {
      myP5.remove();
    };
  }, [imageUrl]);

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-marine-950 ${className}`}
      ref={containerRef}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center text-aqua-500/50 text-xs tracking-widest uppercase">
          Initializing Water Physics...
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center text-red-500/50 text-xs tracking-widest uppercase">
          {error}
        </div>
      )}
    </div>
  );
}
