from PIL import Image, ImageDraw, ImageFont, ImageFilter

width, height = 1200, 300
img = Image.new('RGB', (width, height), '#050505')
draw = ImageDraw.Draw(img)

# Subtle gradient
for y in range(height):
    ratio = y / height
    r = int(8 * (1 - ratio * 0.3))
    g = int(15 + 20 * (1 - ratio))
    b = int(20 + 30 * (1 - ratio))
    draw.line([(0, y), (width, y)], fill=(r, g, b))

try:
    font_title = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 28)
    font_tech = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 18)
except:
    try:
        font_title = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 28)
        font_tech = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 18)
    except:
        font_title = ImageFont.load_default()
        font_tech = ImageFont.load_default()

# Title
title = "TECHNICAL ARSENAL"
bbox = draw.textbbox((0, 0), title, font=font_title)
title_w = bbox[2] - bbox[0]
draw.text(((width - title_w) // 2, 30), title, font=font_title, fill=(0, 240, 255))

# Tech items in a grid
techs = [
    ("React", "TypeScript", "Node.js", "Express"),
    ("Java", "Spring Boot", "AWS", "Docker"),
    ("PostgreSQL", "MongoDB", "Redis", "Kubernetes"),
]

start_y = 90
box_w, box_h = 220, 45
gap_x, gap_y = 30, 20
start_x = (width - (4 * box_w + 3 * gap_x)) // 2

colors = [
    (0, 240, 255),   # cyan
    (0, 200, 255),   # blue-cyan
    (100, 200, 255), # light blue
    (0, 180, 240),   # teal
]

for row_idx, row in enumerate(techs):
    for col_idx, tech in enumerate(row):
        x = start_x + col_idx * (box_w + gap_x)
        y = start_y + row_idx * (box_h + gap_y)
        color = colors[col_idx]
        
        # Draw rounded rect (simplified as rect with glow)
        draw.rectangle([x, y, x + box_w, y + box_h], 
                      outline=(*color, 80), width=1)
        
        # Fill with very subtle color
        overlay = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        overlay_draw = ImageDraw.Draw(overlay)
        overlay_draw.rectangle([x+1, y+1, x + box_w - 1, y + box_h - 1], 
                              fill=(*color, 15))
        img = Image.alpha_composite(img.convert('RGBA'), overlay)
        draw = ImageDraw.Draw(img)
        
        # Text
        bbox = draw.textbbox((0, 0), tech, font=font_tech)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        draw.text((x + (box_w - tw) // 2, y + (box_h - th) // 2 - 5), 
                 tech, font=font_tech, fill=(255, 255, 255))

img_final = img.convert('RGB')
img_final.save('github-tech-banner.png', quality=95)
print("Tech banner saved: github-tech-banner.png")
