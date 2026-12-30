import type { Guide } from "../type";

export const spreadsheets: Guide[] = [
  {
    slug: "preislisten-vergleichen-excel",
    label: "Compare price lists in Excel",
    title: "Compare two price lists in Excel with XLOOKUP",
    description: "Match old and new supplier prices by item number in Excel. Copy formulas to flag duplicates, check missing items and calculate percentage changes.",
    heading: "Compare two price lists in Excel",
    intro: "Your supplier has reordered the catalogue and added two variants. Comparing row by row would flag price changes where none occurred. XLOOKUP retrieves the new price for each item number. Start by checking that the number appears exactly once.",
    example: {
      title: "Three items and just one clear match",
      columns: ["Item", "Old cost", "Matches", "New cost"],
      rows: [
        ["M-010", "€12.00", "1", "€13.80"],
        ["M-011", "€14.00", "0", "Missing"],
        ["M-012", "€18.00", "2", "Check"],
      ],
      takeaway: "M-010 costs 15% more. The two rows for M-012 could represent different volume discounts. Confirm the order quantity before choosing a price.",
    },
    sections: [
      {
        title: "Set up two worksheets",
        text: "Name the sheets Old and New. On each sheet, put item numbers in column A and purchase prices per unit excluding VAT in column B. Use row 1 for the headings. The formulas use English function names, commas between arguments and a final row of 5001. Adjust the ranges to cover your files.",
        steps: [
          "Import item numbers as text. For codes with leading zeros, check the number of characters against the original file.",
          "Remove stray spaces. Check the old list for duplicate codes too before bringing the two sets of prices together.",
        ],
      },
      {
        title: "Count matches in column C",
        text: "Enter the formula in C2 on the Old sheet. The dollar signs keep the search range fixed when you copy the formula. COUNTIF ignores letter case and treats asterisks and question marks as wildcards. If those characters or capital letters distinguish your codes, try the browser-based price checker.",
        formula: '=IF(A2="","Check",COUNTIF(New!$A$2:$A$5001,A2))',
      },
      {
        title: "Look up the new cost in D2",
        text: "XLOOKUP normally returns the first match. Checking C2 prevents Excel from picking a price when several rows share a code. The final zero requires an exact match. Check blank price cells in the original file, because a lookup can return zero for an empty cell.",
        formula: '=IF(C2=0,"Missing",IF(C2=1,XLOOKUP(A2,New!$A$2:$A$5001,New!$B$2:$B$5001,"Missing",0),"Check"))',
      },
      {
        title: "Calculate the percentage change in E2",
        text: "Format column E as a percentage and fill C2 through E2 down the sheet. Filter for “Check” first, then sort by the largest increases. To find items added to the new list, repeat the count on the New sheet using Old as the search range and filter for zero matches.",
        formula: '=IF(AND(ISNUMBER(B2),ISNUMBER(D2),B2>0,D2>0),(D2-B2)/B2,"Check")',
      },
    ],
    question: "Can I do this with Excel 2019?",
    answer: "Excel 2019 does not support XLOOKUP. Save Old and New as separate XLSX files and open them in the price checker. It reads the first worksheet in each file and lets you download a CSV of the results. Your originals stay unchanged.",
    sources: [
      { label: "Microsoft Support · XLOOKUP", url: "https://support.microsoft.com/en-gb/excel/functions/xlookup-function" },
      { label: "Microsoft Support · COUNTIF", url: "https://support.microsoft.com/en-gb/excel/get-started/use-the-countif-function-in-microsoft-excel" },
    ],
  },
  {
    slug: "marge-berechnen-excel",
    label: "Margin and markup in Excel",
    title: "Calculate gross profit margin and weighted margin in Excel",
    description: "Calculate gross margin, markup and revenue-weighted margin in Excel. See why a simple average can overstate your margin across products.",
    heading: "Calculate gross margin in Excel",
    intro: "A product with a 50% margin can contribute less gross profit than one with a 20% margin. The difference is how much you sell of each. With three numbers per item you can calculate the margin per unit and across your entire range.",
    example: {
      title: "Gross profit from ten sales",
      columns: ["Item", "Unit cost", "Price", "Units"],
      rows: [
        ["Bag", "€15.00", "€30.00", "1"],
        ["Backpack", "€40.00", "€50.00", "9"],
      ],
      takeaway: "The bag earns €15 in gross profit and the nine backpacks earn €90. That makes €105 on €480 of sales excluding VAT, a margin of 21.875%. Averaging the two percentages would give 35%.",
    },
    sections: [
      {
        title: "Enter the prices you actually received",
        text: "Copy the four example columns into A to D. Start the data in row 2 beneath the headings. B and C hold unit costs and selling prices excluding VAT. In C, enter the price after any discounts. D holds the number of units sold over the same period.",
        steps: [
          "If an item sold at several prices, add a separate row for each price and the corresponding quantity.",
          "Enter amounts as numbers and apply a currency format. Check for missing prices before you start.",
        ],
      },
      {
        title: "Calculate the margin per unit",
        text: "Enter this formula in E2 and copy it to E3. Subtract the unit cost from the selling price to find the gross profit per unit. Divide by the selling price to get the margin. Format column E as a percentage so Excel displays 0.5 as 50%.",
        formula: '=IF(AND(ISNUMBER(B2),ISNUMBER(C2),B2>0,C2>0),(C2-B2)/C2,"Check")',
      },
      {
        title: "Show markup separately",
        text: "Markup uses the purchase cost as the denominator. The bag costs €15 and earns another €15 in gross profit. That gives a 100% markup and a 50% margin. Calculate markup in F2 and format that column as a percentage too.",
        formula: '=IF(ISNUMBER(E2),(C2-B2)/B2,"Check")',
      },
      {
        title: "Weight the total by revenue",
        text: "Check that every row has valid prices and quantities and that total sales are positive. SUMPRODUCT multiplies each amount by the corresponding number of units sold. Paste the formula into an empty cell formatted as a percentage. Use the same last row in all three ranges when you add items.",
        formula: "=SUMPRODUCT((C2:C3-B2:B3),D2:D3)/SUMPRODUCT(C2:C3,D2:D3)",
      },
    ],
    question: "Does gross margin tell me how much profit I keep?",
    answer: "This calculation only deducts the cost of the goods. Payment fees, postage, returns and operating costs still come out of the gross profit. The price checker shows how a change in unit cost affects each item’s margin at the current selling price. Use the quantities in Excel to calculate your overall margin.",
    sources: [
      { label: "Microsoft Support · Format numbers as percentages", url: "https://support.microsoft.com/en-gb/excel/format-numbers-as-percentages-in-excel" },
      { label: "Microsoft Support · SUMPRODUCT", url: "https://support.microsoft.com/en-gb/excel/functions/sumproduct-function" },
    ],
  },
  {
    slug: "verkaufspreise-automatisch-berechnen",
    label: "Selling prices after fees",
    title: "Calculate selling prices automatically in Excel",
    description: "Set a minimum selling price from cost, fees and target margin. Copy Excel formulas to round up to the nearest cent and allow for a discount.",
    heading: "Calculate selling prices in Excel",
    intro: "When a supplier raises prices, selling fees can change too. Many marketplaces charge a percentage of what the buyer pays. Build the fee into each row of your spreadsheet and check the minimum price before running a promotion.",
    example: {
      title: "Minimum prices on two channels",
      columns: ["Channel", "Fixed cost", "Fee", "Target"],
      rows: [
        ["Shop", "€3.00", "0%", "€50.00"],
        ["Marketplace", "€3.00", "10%", "€58.34"],
      ],
      takeaway: "Both examples assume a €32 purchase cost and a 30% target margin after the costs shown. The example fee is a percentage of the selling price excluding VAT. Use the rates for your own channels.",
    },
    sections: [
      {
        title: "Enter the costs for one unit",
        text: "For the marketplace example, enter the €32 purchase cost excluding VAT in A2 and €3 of other fixed costs per unit in B2. Enter the 10% selling fee in C2 and the 30% target margin in D2. Include the percentage signs.",
        steps: [
          "Allocate order costs across the items in the order. A product shipped on its own bears the full cost.",
          "Check how the platform calculates its fee. Adjust the formula for fees charged on tax-inclusive prices, shipping charges or different sales tiers.",
        ],
      },
      {
        title: "Calculate the minimum price in E2",
        text: "For every euro of sales excluding VAT, the marketplace takes 10 cents and you want to keep 30 cents after costs. That leaves 60 cents per euro to cover the €35 unit cost. The formula flags missing inputs and catches cases where the fee and target margin add up to 100% or more.",
        formula: '=IF(OR(COUNT(A2:D2)<>4,A2<=0,MIN(B2:D2)<0,C2+D2>=1),"Check",ROUNDUP((A2+B2)/(1-C2-D2),2))',
      },
      {
        title: "Check the effect of rounding",
        text: "The exact minimum is €58.333… At €58.33, the margin falls just below 30% before the platform rounds its fee. ROUNDUP sets the price to €58.34. In F2, calculate the margin again using that rounded price and compare it with your actual marketplace statement.",
        formula: '=IF(ISNUMBER(E2),(E2-A2-B2-E2*C2)/E2,"Check")',
      },
      {
        title: "Allow for a planned discount",
        text: "Enter a discount such as 5% in G2. To receive at least €58.34 after the discount, you need a list price of €61.42 excluding VAT. Check the figures once before copying the formulas to other items. Test the final rounding in the basket.",
        formula: '=IF(AND(ISNUMBER(E2),ISNUMBER(G2),G2>=0,G2<1),ROUNDUP(E2/(1-G2),2),"Check")',
      },
    ],
    question: "Which price does the Nexlytic price checker calculate?",
    answer: "The price checker calculates a target price from the new unit cost and the gross margin you want before additional costs. Use the CSV export as a starting point for the fee calculation. The checker leaves your shop prices unchanged.",
    sources: [
      { label: "Microsoft Support · ROUNDUP", url: "https://support.microsoft.com/en-gb/excel/functions/roundup-function" },
    ],
  },
];
