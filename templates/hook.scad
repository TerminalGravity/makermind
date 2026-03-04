// MakerMind Template: Hook
// Versatile wall or surface hook

// Parameters (injected by MakerMind)
hook_width = 20;      // mm - width of hook
hook_depth = 30;      // mm - how far hook extends
hook_height = 15;     // mm - inner height of hook curve
base_width = 30;      // mm - mounting base width
base_height = 40;     // mm - mounting base height
base_thickness = 5;   // mm - base plate thickness
hook_thickness = 6;   // mm - hook material thickness
mounting_holes = true;
num_hooks = 1;        // 1 or 2 hooks

// Derived
hook_radius = hook_height / 2;

module hook() {
    union() {
        // Base plate
        cube([base_width, base_thickness, base_height]);
        
        // Hook(s)
        for (i = [0 : num_hooks - 1]) {
            x_offset = num_hooks == 1 ? 
                       (base_width - hook_width) / 2 : 
                       i * (base_width - hook_width);
            
            translate([x_offset, base_thickness, base_height * 0.6])
            hook_shape();
        }
    }
}

module hook_shape() {
    // Horizontal arm
    cube([hook_width, hook_depth - hook_radius, hook_thickness]);
    
    // Curved end
    translate([0, hook_depth - hook_radius, hook_thickness + hook_radius])
    rotate([0, 90, 0])
    difference() {
        cylinder(h = hook_width, r = hook_radius + hook_thickness, $fn = 32);
        cylinder(h = hook_width, r = hook_radius, $fn = 32);
        translate([-hook_radius - hook_thickness - 1, 0, 0])
        cube([hook_radius * 2 + hook_thickness * 2 + 2, 
              hook_radius + hook_thickness + 1, 
              hook_width]);
    }
}

// Mounting holes
difference() {
    hook();
    
    if (mounting_holes) {
        // Top hole
        translate([base_width / 2, -1, base_height - 8])
        rotate([-90, 0, 0])
        cylinder(h = base_thickness + 2, d = 4, $fn = 16);
        
        // Bottom hole  
        translate([base_width / 2, -1, 8])
        rotate([-90, 0, 0])
        cylinder(h = base_thickness + 2, d = 4, $fn = 16);
    }
}
