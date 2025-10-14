/**
 * PACKAGE DATA TEMPLATE
 *
 * Use this template to create new package sections.
 * Copy the structure below and customize it for your needs.
 */

// Example: New Package Category
export const examplePackages = [
  // Basic Package (minimal fields)
  {
    title: "Basic Package Name",
    price: "$500", // Optional
    features: ["Feature 1", "Feature 2", "Feature 3"],
  },

  // Popular Package (with all basic fields)
  {
    title: "Popular Package – $1,500",
    price: "$1,500",
    isPopular: true, // Shows "MOST POPULAR" badge
    description:
      "Short description explaining what this package offers and who it's for.",
    features: [
      "Feature 1 with detailed explanation",
      "Feature 2 with detailed explanation",
      "Feature 3 with detailed explanation",
      "Feature 4 with detailed explanation",
    ],
    whatYouProvide: [
      // Optional: Shows "What You Provide:" section
      "Item 1 customer needs to provide",
      "Item 2 customer needs to provide",
      "Item 3 customer needs to provide",
    ],
  },

  // Premium Package (with modal "Read More" functionality)
  {
    title: "Premium Package – $3,000",
    price: "$3,000",
    description: "Comprehensive description of the premium offering.",
    features: [
      "Premium feature 1",
      "Premium feature 2",
      "Premium feature 3",
      "Premium feature 4",
      "Premium feature 5",
    ],
    reward: "Ultimate outcome and value proposition.",
    // moreDetails enables "Read More" button and modal popup
    moreDetails: {
      overview:
        "Detailed explanation shown in modal. This can be longer and more comprehensive.",
      benefits: [
        "Additional benefit 1",
        "Additional benefit 2",
        "Additional benefit 3",
      ],
      deliverables: [
        "Specific deliverable 1",
        "Specific deliverable 2",
        "Specific deliverable 3",
      ],
      timeline: "Expected timeline for completion (e.g., '4-6 weeks')",
      notes: "Important notes, disclaimers, or requirements for this package.",
    },
  },

  // Full Width Special Package
  {
    title: "Special Campaign Package",
    price: "Custom Pricing",
    fullWidth: true, // Makes this card span the full width
    description: "Special long-term or custom package description.",
    features: [
      "Comprehensive feature 1",
      "Comprehensive feature 2",
      "Comprehensive feature 3",
      "Comprehensive feature 4",
    ],
    moreDetails: {
      overview: "Detailed campaign overview...",
      benefits: ["Benefit 1", "Benefit 2"],
      timeline: "6-12 months",
      notes: "This is a premium commitment package...",
    },
  },
];

/**
 * HOW TO USE IN YOUR PAGE:
 *
 * 1. Import the package data in your page:
 *    import { examplePackages } from "@/data/yourDataFile";
 *
 * 2. Import the Packages component:
 *    import Packages from "@/components/ui/Packages";
 *
 * 3. Use the component in your JSX:
 *    <Packages
 *      sectionTag="✨ Your Tag"
 *      sectionTitle="YOUR SECTION TITLE"
 *      sectionDescription="Optional description text"
 *      packages={examplePackages}
 *      gridCols={3}  // Options: 1, 2, 3, or 4
 *      backgroundColor={{  // Optional custom background
 *        background: "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)"
 *      }}
 *    />
 */

/**
 * GRID LAYOUT OPTIONS:
 *
 * gridCols={1} - Single column (good for detailed packages)
 * gridCols={2} - Two columns (good for 2, 4, or 6 packages)
 * gridCols={3} - Three columns (good for 3, 6, or 9 packages) - DEFAULT
 * gridCols={4} - Four columns (good for 4 or 8 packages)
 *
 * Note: Grid is responsive and automatically adjusts on mobile
 */

/**
 * STYLING TIPS:
 *
 * - Use isPopular: true on your best-selling/recommended package
 * - Use fullWidth: true for special campaign packages that need more space
 * - Add moreDetails to packages that need detailed explanation
 * - Keep feature lists concise (3-6 items ideal)
 * - Use reward field to highlight the main benefit
 */
