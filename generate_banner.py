from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

# Create banner image
width, height = 1200, 400
img = Image.new('RGB', (width, height), '#050505')
draw = ImageDraw.Draw(img)

# Draw gradient background (teal to dark)
for y in range(height):
    ratio = y / height
    r = int(5 * (1 - ratio * 0.5))
    g = int(20 + 40 * (1 - ratio))
    b = int(30 + 50 * (1 - ratio))
    draw.line([(0, y), (width, y)], fill=(r, g, b))

# Draw grid pattern
for x in range(0, width, 40):
    draw.line([(x, 0), (x, height)], fill=(0, 240, 255, 30), width=1)
for y in range(0, height, 40):
    draw.line([(0, y), (width, y)], fill=(0, 240, 255, 30), width=1)

# Draw floating particles
particles = [(100, 80, 3), (900, 120, 2), (500, 300, 2.5), (1100, 250, 2), (200, 320, 1.5)]
for px, py, pr in particles:
    for i in range(3):
        alpha = int(80 * (1 - i * 0.3))
        draw.ellipse([px-pr*3+i*2, py-pr*3+i*2, px+pr*3-i*2, py+pr*3-i*2], 
                     fill=(0, 240, 255, alpha), outline=None)

# Try to load a nice font, fallback to default
try:
    font_large = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 72)
    font_small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 24)
    font_tiny = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 14)
except:
    try:
        font_large = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 72)
        font_small = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 24)
        font_tiny = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 14)
    except:
        font_large = ImageFont.load_default()
        font_small = ImageFont.load_default()
        font_tiny = ImageFont.load_default()

# Draw glowing text effect - VIKAS RAPOLU
text = "VIKAS RAPOLU"
# Get text size
bbox = draw.textbbox((0, 0), text, font=font_large)
text_w = bbox[2] - bbox[0]
text_h = bbox[3] - bbox[1]
text_x = (width - text_w) // 2
text_y = 140

# Draw glow layers
for glow in range(15, 0, -3):
    glow_color = (0, 240 - glow * 10, 255 - glow * 5)
    draw.text((text_x, text_y), text, font=font_large, fill=glow_color)
    # Blur effect by drawing slightly offset
    img_glow = img.filter(ImageFilter.GaussianBlur(radius=glow))
    # We need to composite - simpler approach: draw multiple times

# Better glow approach: draw on separate layer
img_clean = img.copy()
draw_clean = ImageDraw.Draw(img_clean)

# Create glow layer
glow_layer = Image.new('RGBA', (width, height), (0, 0, 0, 0))
glow_draw = ImageDraw.Draw(glow_layer)

# Draw text multiple times for glow
for offset in range(20, 0, -2):
    alpha = int(30 - offset * 1.5)
    if alpha > 0:
        glow_draw.text((text_x, text_y), text, font=font_large, 
                      fill=(0, 240, 255, alpha))

# Blur the glow
glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(radius=12))

# Composite glow onto original
img = Image.alpha_composite(img.convert('RGBA'), glow_layer)

# Draw main text bright
draw_final = ImageDraw.Draw(img)
draw_final.text((text_x, text_y), text, font=font_large, fill=(255, 255, 255))

# Draw subtitle
sub = "SOFTWARE ENGINEER"
bbox2 = draw_final.textbbox((0, 0), sub, font=font_small)
sub_w = bbox2[2] - bbox2[0]
sub_x = (width - sub_w) // 2
draw_final.text((sub_x, text_y + 90), sub, font=font_small, fill=(0, 240, 255))

# Draw decorative line
line_y = text_y + 140
draw_final.line([(width//2 - 100, line_y), (width//2 + 100, line_y)], 
                fill=(0, 240, 255, 100), width=1)

# Draw diamond shape
diamond_x, diamond_y = width // 2, line_y
diamond_size = 6
draw_final.polygon([
    (diamond_x, diamond_y - diamond_size),
    (diamond_x + diamond_size, diamond_y),
    (diamond_x, diamond_y + diamond_size),
    (diamond_x - diamond_size, diamond_y)
], fill=(0, 240, 255))

# Draw bottom tagline
tag = "Building production-grade web applications with React, Node.js & Java/Spring Boot"
bbox3 = draw_final.textbbox((0, 0), tag, font=font_tiny)
tag_w = bbox3[2] - bbox3[0]
tag_x = (width - tag_w) // 2
draw_final.text((tag_x, line_y + 30), tag, font=font_tiny, fill=(150, 200, 210))

# Convert back to RGB and save
img_final = img.convert('RGB')
img_final.save('github-banner.png', quality=95)
print("Banner saved: github-banner.png")
