import type { Guide } from "../type";

export const purchasing: Guide[] = [
  {
    slug: "lieferantenpreise-vergleichen",
    label: "Compare supplier quotes",
    title: "Compare supplier prices with volume discounts",
    description: "Compare two supplier quotes at your actual order volume. See how minimum orders, quantity discounts and delivery charges change the total.",
    heading: "How to compare supplier prices",
    intro: "You need 80 shipping boxes. One supplier quotes €2.40 per box and another quotes €2.50. The second offer saves you €64. The difference comes down to how many boxes you have to buy and what you pay for delivery.",
    example: {
      title: "Two quotes for the same box",
      columns: ["Needed", "Supplier A", "Supplier B", "Saving"],
      rows: [
        ["80 boxes", "€264", "€200", "€64 with B"],
        ["120 boxes", "€312", "€300", "€12 with B"],
        ["150 boxes", "€384", "€337.50", "€46.50 with B"],
        ["200 boxes", "€414", "€450", "€36 with A"],
      ],
      takeaway: "Totals include delivery and exclude VAT. Even if you only need 80 boxes, A ships at least 100. At 200 boxes, A’s volume discount makes it the cheaper supplier.",
    },
    sections: [
      {
        title: "Which price tier applies to your order?",
        text: "In this example, the supplier applies the lower price to every box in the order. Check your quote carefully. Some suppliers only discount the boxes above the threshold.",
        steps: [
          "Supplier A has a minimum order of 100 boxes at €2.40 each. From 200 boxes, the price drops to €1.95 each. Delivery costs €24 per order.",
          "Supplier B has a minimum order of 50 boxes at €2.50 each. From 150 boxes, the price drops to €2.25 each. Delivery is free.",
        ],
      },
      {
        title: "Work out how many units you have to buy",
        text: "Start with the quantity you need and increase it to the supplier’s minimum if necessary. If the supplier sells in bundles, round up to the next full bundle. For 80 boxes from A, you pay for 100 at €2.40 each plus €24 for delivery. The other 20 boxes go into stock.",
        formula: "Total order cost = quantity ordered × price at that volume + delivery",
      },
      {
        title: "Compare the quotes in the price checker",
        text: "In each file, keep one row per item using the price tier your order qualifies for. Divide the total order cost by the number of units delivered. For an order covering 80 boxes, this gives €2.64 per delivered box from A and €2.50 from B. Use the same item number in both files to compare these figures. Keep a separate record of the total spend and any extra stock.",
      },
    ],
    question: "Is it worth ordering more to reach the next tier?",
    answer: "With A, 190 boxes cost €480 delivered. At 200 boxes, the total drops to €414. If you have room for the extra boxes, you save €66 on this order. Compare the total just below each threshold with the total at the threshold.",
  },
  {
    slug: "einkaufspreise-vergleichen",
    label: "Purchase costs per unit",
    title: "Compare purchase prices per unit or kilogram",
    description: "Check how a change in pack size, discount or delivery cost affects the price you pay per unit. Follow a worked example using two coffee orders.",
    heading: "Compare purchase prices per unit",
    intro: "A case of coffee now costs €36 instead of €48. The supplier has also changed the number of bags, the weight of each bag and your discount. How much will you pay for a kilogram of coffee?",
    example: {
      title: "Smaller bags and a lower discount",
      columns: ["Per case", "Previous", "New"],
      rows: [
        ["Contents", "12 × 500 g", "10 × 450 g"],
        ["Total weight", "6 kg", "4.5 kg"],
        ["List price ex VAT", "€48.00", "€36.00"],
        ["Discount", "10%", "5%"],
        ["After discount", "€43.20", "€34.20"],
        ["Share of delivery", "€1.80", "€1.80"],
        ["Cost per kg", "€7.50", "€8.00"],
      ],
      takeaway: "The list price per case falls by 25%, yet the delivered cost per kilogram rises by 6.67%. To buy 18 kg you now need four cases for €144. Previously, three cases cost €135.",
    },
    sections: [
      {
        title: "Choose a common unit",
        text: "Use the same unit for both dates. A kilogram works for coffee, a litre for cleaning fluid and a batch of 100 for screws. Check the grade, variety and specifications first. Give a different product its own line in the comparison.",
        steps: [
          "Multiply the number of bags by the weight of each bag in grams.",
          "Divide by 1,000 to get the total weight of the case in kilograms.",
        ],
      },
      {
        title: "Add the cost of delivery",
        text: "Use prices excluding VAT for both periods. Deduct the agreed discount from the list price unless the invoice already accounts for it. Allocate shared delivery charges consistently across the order, for example by weight. In the example, each case carries €1.80 in delivery costs.",
        formula: "Cost per kg = (discounted case price + share of delivery) ÷ weight in kg",
      },
      {
        title: "Check the change across your catalogue",
        text: "Prepare one list for each date with your internal item number and the cost per unit. If the packaging codes have changed, check the products before assigning the same reference to both. Use the older file as your baseline in the price checker. To see the margin per kilogram, enter the selling price per kilogram too.",
      },
    ],
    question: "How do I compare prices below one cent?",
    answer: "Convert both lists to a larger unit. At €0.0035 per screw, 1,000 screws cost exactly €3.50. You can compare that amount to two decimal places. Include the unit in the column heading and round only after converting.",
  },
  {
    slug: "preisaenderungen-automatisch-erkennen",
    label: "Spot price changes",
    title: "Detect price changes in supplier lists automatically",
    description: "Match weekly supplier price lists by SKU and see which increases to review first based on order volume, extra cost and the margin at risk.",
    heading: "Spot changes in supplier prices",
    intro: "One item goes up by 12% and another by just 1.5%. Which supplier do you call first? A weekly comparison shows how much each price has changed. Add your planned order quantities to see which change will cost you the most.",
    example: {
      title: "What changes on next week’s order?",
      columns: ["Item", "Change", "Units", "Extra cost"],
      rows: [
        ["Box", "+1.5%", "6,000", "+€180"],
        ["Tape dispenser", "+12%", "20", "+€24"],
        ["Tape", "−5%", "100", "−€30"],
      ],
      takeaway: "Boxes go from €2.00 to €2.03 each and dispensers from €10.00 to €11.20. Tape drops from €6.00 to €5.70. Overall, the order costs an extra €174 before VAT.",
    },
    sections: [
      {
        title: "Use a consistent baseline each week",
        text: "Compare the last approved price list with the new supplier file. Record when you ran the comparison and when the new prices take effect. Select the SKU and purchase price excluding VAT in both files. If the first list includes your current selling price excluding VAT, the price checker can also show the new margin.",
      },
      {
        title: "Check missing items and duplicate codes",
        text: "Review any flagged rows before calculating the cost impact. A missing price could be the result of an incomplete export.",
        steps: [
          "If an item is missing from the second list, check the export filters, leading zeros and any changes to item numbers. Keep the existing price until you can explain the difference.",
          "If the same code appears more than once, check quantity tiers, variants and effective dates. Select the relevant row for each SKU and compare the files again.",
        ],
      },
      {
        title: "Rank the changes by cost and margin",
        text: "Export all results as a CSV and add the planned order quantity for each SKU to your spreadsheet. Sort by extra cost. For example, you might review any increase of at least €100 a week or 10% per unit. Also check every item whose new purchase price exceeds its selling price.",
        formula: "Extra cost = (new unit cost − previous unit cost) × planned order quantity",
      },
    ],
    question: "Can the price checker fetch my files every week?",
    answer: "You select both files in your browser and start the comparison yourself. Scheduled runs need a connection to your data source. Decide how to tell when each file is complete, who will investigate discrepancies and who can approve price changes.",
  },
];
