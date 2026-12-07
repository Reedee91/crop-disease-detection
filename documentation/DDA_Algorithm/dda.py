import math
import matplotlib.pyplot as plt
import matplotlib.patches as patches

def dda(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1

    m = dy / dx if dx != 0 else None
    print("Slope =", m)

    if dx == 0 and dy == 0:
        return [(x1, y1)]

    if m is not None and abs(m) <= 1:
        print("Case 1")
        steps = abs(dx)
        x_inc = 1 if dx > 0 else -1
        y_inc = m * x_inc
    else:
        print("Case 2")
        steps = abs(dy)
        y_inc = 1 if dy > 0 else -1
        x_inc = (1 / m) * y_inc if m is not None else 0

    x, y = x1, y1
    points = []

    for i in range(steps + 1):
        points.append((math.floor(x + 0.5), math.floor(y + 0.5)))
        x += x_inc
        y += y_inc

    return points


x1 = int(input("Enter x1: "))
y1 = int(input("Enter y1: "))
x2 = int(input("Enter x2: "))
y2 = int(input("Enter y2: "))

points = dda(x1, y1, x2, y2)
print("Line points:", points)

fig, ax = plt.subplots(figsize=(8, 5.6))

for x, y in points:
    square = patches.Rectangle((x - 0.5, y - 0.5), 1, 1,
                               facecolor='#ed7628', edgecolor='none')
    ax.add_patch(square)

ax.plot([x1, x2], [y1, y2], color='#1F2D4D', linewidth=1.5)

lo_x = min(x1, x2, 0)
lo_y = min(y1, y2, 0)
hi_x = max(x1, x2)
hi_y = max(y1, y2)

ax.set_xlim(lo_x - 0.5, hi_x + 1.5)
ax.set_ylim(lo_y - 0.5, hi_y + 1.5)

ax.set_xticks(range(lo_x, hi_x + 2))
ax.set_yticks(range(lo_y, hi_y + 2))
ax.set_xticks([i - 0.5 for i in range(lo_x, hi_x + 3)], minor=True)
ax.set_yticks([i - 0.5 for i in range(lo_y, hi_y + 3)], minor=True)
ax.grid(which='minor', color='#C9D6E8', linewidth=1)
ax.tick_params(which='both', length=0, labelsize=8)

ax.set_aspect('equal')
plt.show()