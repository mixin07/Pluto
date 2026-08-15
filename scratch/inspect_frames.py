import os
import glob
from PIL import Image, ImageFilter

space_dir = r"c:\Users\A.YUVAN AVINASH\.gemini\antigravity-ide\scratch\Pluto\public\assets\space-animation"
orbital_dir = r"c:\Users\A.YUVAN AVINASH\.gemini\antigravity-ide\scratch\Pluto\public\assets\orbital-animation"

print("Checking space animation files...")
space_files = sorted(glob.glob(os.path.join(space_dir, "*.webp")))
orbital_files = sorted(glob.glob(os.path.join(orbital_dir, "*.webp")))

print(f"Space files count: {len(space_files)}")
print(f"Orbital files count: {len(orbital_files)}")

if space_files:
    img = Image.open(space_files[0])
    print(f"Space Frame 0 size: {img.size}, mode: {img.mode}")

if orbital_files:
    img2 = Image.open(orbital_files[0])
    print(f"Orbital Frame 0 size: {img2.size}, mode: {img2.mode}")
