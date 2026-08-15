import os
import glob
import cv2
import numpy as np

space_dir = r"c:\Users\A.YUVAN AVINASH\.gemini\antigravity-ide\scratch\Pluto\public\assets\space-animation"
orbital_dir = r"c:\Users\A.YUVAN AVINASH\.gemini\antigravity-ide\scratch\Pluto\public\assets\orbital-animation"

def clean_space_frames(folder):
    files = sorted(glob.glob(os.path.join(folder, "*.webp")))
    print(f"\nCleaning {len(files)} frames in {folder}...")
    
    cleaned_count = 0
    for fpath in files:
        img = cv2.imread(fpath)
        if img is None:
            continue
            
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Create mask for small/medium isolated bright star glints
        # Threshold bright star pixels
        _, thresh = cv2.threshold(gray, 130, 255, cv2.THRESH_BINARY)
        
        # Find contours of bright elements
        contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        
        mask = np.zeros(gray.shape, dtype=np.uint8)
        
        for cnt in contours:
            area = cv2.contourArea(cnt)
            x, y, w, h = cv2.boundingRect(cnt)
            
            # The Sun and major planets have very large bounding areas (> 3500 px) or are central.
            # 4-point diamond star symbols have smaller/medium area (10 to 2500 px) or specific glint shape.
            if 15 <= area <= 2500:
                # Fill mask for star removal
                cv2.drawContours(mask, [cnt], -1, 255, -1)
                
        # Dilate mask slightly to cover the star spikes fully
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
        mask_dilated = cv2.dilate(mask, kernel, iterations=1)
        
        # Inpaint to remove stars smoothly
        cleaned = cv2.inpaint(img, mask_dilated, inpaintRadius=5, flags=cv2.INPAINT_TELEA)
        
        # Overwrite original WebP frame
        cv2.imwrite(fpath, cleaned, [cv2.IMWRITE_WEBP_QUALITY, 92])
        cleaned_count += 1

    print(f"Successfully cleaned {cleaned_count} frames in {folder}!")

clean_space_frames(space_dir)
clean_space_frames(orbital_dir)
print("\nALL ANIMATION FRAMES CLEANED SUCCESSFULLY!")
