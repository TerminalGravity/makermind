// MakerMind Template: Phone Stand
// Parametric phone/tablet stand with adjustable angle

// Parameters (injected by MakerMind)
width = 80;           // mm - total width
depth = 50;           // mm - base depth
height = 40;          // mm - back height
angle = 60;           // degrees - viewing angle
phone_thickness = 10; // mm - slot depth for phone
lip_height = 5;       // mm - front lip to hold phone
wall_thickness = 3;   // mm

// Calculated values
slot_depth = phone_thickness + 2;
back_angle = 90 - angle;

module phone_stand() {
    difference() {
        union() {
            // Base
            cube([width, depth, wall_thickness]);
            
            // Back support (angled)
            translate([0, depth - wall_thickness, 0])
            rotate([back_angle, 0, 0])
            cube([width, wall_thickness, height]);
            
            // Front lip
            cube([width, wall_thickness, lip_height + wall_thickness]);
            
            // Side supports
            hull() {
                cube([wall_thickness, depth, wall_thickness]);
                translate([0, depth - wall_thickness, 0])
                rotate([back_angle, 0, 0])
                cube([wall_thickness, wall_thickness, height]);
            }
            
            translate([width - wall_thickness, 0, 0])
            hull() {
                cube([wall_thickness, depth, wall_thickness]);
                translate([0, depth - wall_thickness, 0])
                rotate([back_angle, 0, 0])
                cube([wall_thickness, wall_thickness, height]);
            }
        }
        
        // Phone slot
        translate([wall_thickness, wall_thickness, wall_thickness])
        cube([width - 2*wall_thickness, slot_depth, lip_height + 1]);
        
        // Cable routing hole
        translate([width/2, depth/2, -1])
        cylinder(h = wall_thickness + 2, d = 15, $fn = 32);
    }
}

phone_stand();
