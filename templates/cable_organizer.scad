// MakerMind Template: Cable Organizer
// Multi-slot cable management with customizable slots

// Parameters (injected by MakerMind)
width = 100;          // mm - total width
depth = 30;           // mm - base depth  
height = 25;          // mm - total height
num_slots = 5;        // number of cable slots
slot_width = 8;       // mm - width of each slot
slot_depth = 15;      // mm - how deep cables sit
wall_thickness = 3;   // mm
mounting_holes = true; // add screw holes

// Calculated values
slot_spacing = (width - wall_thickness) / num_slots;

module cable_organizer() {
    difference() {
        // Main body
        cube([width, depth, height]);
        
        // Cable slots
        for (i = [0 : num_slots - 1]) {
            translate([wall_thickness + i * slot_spacing + (slot_spacing - slot_width) / 2, 
                       (depth - slot_depth) / 2, 
                       height - slot_depth])
            slot();
        }
        
        // Mounting holes
        if (mounting_holes) {
            translate([wall_thickness * 2, depth / 2, -1])
            cylinder(h = wall_thickness + 2, d = 4, $fn = 16);
            
            translate([width - wall_thickness * 2, depth / 2, -1])
            cylinder(h = wall_thickness + 2, d = 4, $fn = 16);
        }
    }
}

module slot() {
    hull() {
        // Entry (wider at top)
        translate([0, 0, slot_depth])
        cube([slot_width, slot_depth, 1]);
        
        // Bottom (narrower)
        translate([slot_width * 0.1, slot_depth * 0.2, 0])
        cube([slot_width * 0.8, slot_depth * 0.6, 1]);
    }
}

cable_organizer();
