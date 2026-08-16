window.checklistData = {
  services: [
    {
      key: "routine",
      name: "Routine Clean",
      short: "Routine",
      eyebrow: "Maintained-home upkeep",
      description: "For homes already in good condition that need regular upkeep.",
      included: "Core kitchen, bathroom, living-area, bedroom, floor, and reachable-surface maintenance.",
      notIncluded: "Homes with significant buildup or homes needing an initial reset may require a Deep Clean."
    },
    {
      key: "deep",
      name: "Deep Clean",
      short: "Deep",
      eyebrow: "Detailed reset",
      description: "For first visits, seasonal resets, or homes with more visible buildup.",
      included: "Routine tasks plus baseboards, door frames, cabinet fronts, heavier kitchen and bathroom buildup, and reachable detail dusting.",
      notIncluded: "Biohazard, hoarding, pest waste, construction debris, restoration work, or full wall washing."
    },
    {
      key: "move",
      name: "Move-In / Move-Out",
      short: "Move-In/Out",
      eyebrow: "Empty-home turnover",
      description: "Best when the home is empty and cabinets, drawers, closets, and appliances are cleared.",
      included: "Accessible empty storage interiors, appliance interiors, vents, sills, and quoted sweep areas.",
      notIncluded: "Carpet extraction, upholstery cleaning, hauling, restoration, or moving heavy appliances and furniture."
    }
  ],
  groups: [
    {
      area: "Kitchen",
      tasks: [
        { task: "Counters, backsplash, sink, and faucet", routine: "included", deep: "included", move: "included" },
        { task: "Microwave inside and outside", routine: "included", deep: "included", move: "included" },
        { task: "Appliance exteriors", routine: "included", deep: "included", move: "included" },
        { task: "Cabinet and drawer fronts", routine: "excluded", deep: "included", move: "included" },
        { task: "Inside empty cabinets and drawers", routine: "excluded", deep: "addon", move: "included", note: "Empty before service." },
        { task: "Inside refrigerator", routine: "addon", deep: "addon", move: "included", note: "Empty before service." },
        { task: "Inside oven", routine: "addon", deep: "addon", move: "included", note: "Normal-use buildup; custom review for heavy buildup." },
        { task: "Range hood exterior", routine: "excluded", deep: "included", move: "included" },
        { task: "Range hood interior and filter detail", routine: "addon", deep: "addon", move: "addon", note: "Quote separately." }
      ]
    },
    {
      area: "Bathrooms",
      tasks: [
        { task: "Toilets, base, and behind", routine: "included", deep: "included", move: "included" },
        { task: "Tub, shower, sink, faucet, counters, and mirrors", routine: "included", deep: "included", move: "included" },
        { task: "Surface scrub of accessible tile and grout", routine: "excluded", deep: "included", move: "included", note: "Permanent stains may remain." },
        { task: "Hard-water buildup and heavy soap scum", routine: "addon", deep: "included", move: "included", note: "Cleaning cannot reverse permanent staining or damage." },
        { task: "Mold, biohazard, urine, feces, or animal waste", routine: "excluded", deep: "excluded", move: "excluded", note: "Specialist service required." }
      ]
    },
    {
      area: "Living areas and bedrooms",
      tasks: [
        { task: "Dust reachable surfaces, lamps, frames, and sills", routine: "included", deep: "included", move: "included" },
        { task: "Vacuum, sweep, mop, and empty trash", routine: "included", deep: "included", move: "included" },
        { task: "Make beds when fresh linens are provided", routine: "included", deep: "included", move: "excluded" },
        { task: "Baseboards", routine: "excluded", deep: "included", move: "included" },
        { task: "Door frames", routine: "excluded", deep: "included", move: "included" },
        { task: "Reachable fans and fixtures", routine: "excluded", deep: "included", move: "included", note: "Define your maximum ladder height." },
        { task: "Move light furniture", routine: "excluded", deep: "addon", move: "addon", note: "Set a weight limit; exclude heavy furniture, appliances, and rugs." },
        { task: "Heavy pet hair", routine: "addon", deep: "addon", move: "addon", note: "Pet waste is excluded." }
      ]
    },
    {
      area: "Windows, closets, garage, laundry, and walls",
      tasks: [
        { task: "Reachable interior windows", routine: "excluded", deep: "included", move: "included", note: "Set an included quantity and height limit." },
        { task: "Window tracks and blinds", routine: "addon", deep: "addon", move: "addon", note: "Quote separately." },
        { task: "Inside empty closets", routine: "excluded", deep: "addon", move: "included", note: "Empty before service." },
        { task: "Garage and basement sweeping", routine: "excluded", deep: "addon", move: "included", note: "Only when listed in the quote; no hauling or organizing." },
        { task: "Laundry and folding", routine: "addon", deep: "addon", move: "addon", note: "Machine cycle time controls completion." },
        { task: "Light wall spot-cleaning", routine: "addon", deep: "addon", move: "addon", note: "Small safe spots only." },
        { task: "Full wall washing", routine: "excluded", deep: "excluded", move: "excluded", note: "May damage paint; refer to a specialist." }
      ]
    }
  ],
  beforeArrival: [
    "Pick up clothing, toys, trash, dishes, paperwork, and personal items from floors and surfaces.",
    "Confirm every room, priority area, access instruction, and add-on before service begins.",
    "Unlock rooms and provide working keys or codes.",
    "Empty cabinets, drawers, closets, refrigerator, and oven before interior cleaning.",
    "Send photos before booking when the home has heavy buildup or unusual conditions.",
    "Complete a quick walkthrough before service when possible."
  ],
  addOns: [
    "Inside oven",
    "Inside refrigerator",
    "Window tracks and blinds",
    "Extra interior windows",
    "Laundry and folding",
    "Heavy pet hair",
    "Organization or decluttering",
    "Extra rooms, accessory units, patios, garages, or basements"
  ],
  exclusions: [
    "Unsafe high areas or climbing beyond the company's ladder policy",
    "Moving heavy furniture, appliances, large rugs, or items over the company's weight limit",
    "Mold, pest waste, hoarding, biohazard, bodily fluids, urine, feces, or animal waste",
    "Carpet shampooing, stain extraction, upholstery cleaning, or floor restoration",
    "Full wall washing or paint-risk work",
    "Construction debris removal without a custom post-construction scope",
    "Fragile antiques, fine art, electronics, or irreplaceable items beyond light dusting around them"
  ],
  rules: [
    ["The checklist defines the promise", "The selected service and approved add-ons define the job. Confirm changes before the appointment."],
    ["Check the work", "Review each accessible room against the booked checklist before the team leaves and document completed work when appropriate."],
    ["Stop before changing scope", "If the home requires materially more work, pause and ask the customer before adding time, cost, or tasks."],
    ["Define service time", "Explain whether your additional-time rate is per cleaner-hour, team-hour, or another unit so customers can compare accurately."],
    ["Plan add-ons ahead", "Unscheduled extra time does not automatically add optional work to the booked service."],
    ["Prioritize when needed", "For time-limited or custom cleans, list priorities in order and explain what may remain unfinished."],
    ["Invite questions", "If an item is not listed, ask the customer to confirm it before service rather than making assumptions."]
  ]
};
