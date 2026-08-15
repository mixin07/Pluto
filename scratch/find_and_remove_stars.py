import os
import glob
import cv2
import numpy as np

space_dir = r"c:\Users\A.YUVAN AVINASH\.gemini\antigravity-ide\scratch\Pluto\public\assets\space-animation"
orbital_dir = r"c:\Users\A.YUVAN AVINASH\.gemini\antigravity-ide\scratch\Pluto\public\assets\orbital-animation"

def analyze_folder(folder_path):
    files = sorted(glob.glob(os.path.join(folder_path, "*.webp")))
    print(f"\nAnalyzing {len(files)} files in {folder_path}...")
    
    # Load first 10 frames to inspect bright star locations
    star_locations = []
    for f in files[:20]:
        img = cv2.imread(f)
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Threshold for bright spots (above brightness 180)
        _, thresh = cv2.threshold(gray, 180, 255, cv2.THRESH_BINARY)
        num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(thresh)
        
        for i in range(1, num_labels):
            area = stats[i, cv2.CC_STAT_AREA]
            w = stats[i, cv2.CC_STAT_WIDTH]
            h = stats[i, cv2.CC_STAT_HEIGHT]
            cx, cy = centroids[i]
            
            # 4-point star symbols typically have area between 15 and 800 pixels and aspect ratio around 1
            if 10 <= area <= 1500 and 0.5 <= (w / h) <= 2.0:
                star_locations.append((f, int(cx), int(cy), area, w, h))

    print(f"Detected {len(star_locations)} potential star symbol occurrences in first 20 frames.")
    for loc in star_locations[:10]:
        print(f"File: {os.path.basename(loc[0])}, Pos: ({loc[1]}, {loc[2]}), Area: {loc[3]}, Size: {loc[4]}x{loc[5]}")

analyze_folder(space_dir)
analyze_folder(orbital_dir)
