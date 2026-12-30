import type { Guide } from "../type";

export const shops: Guide[] = [
  {
    slug: "lieferantenpreislisten-automatisieren",
    label: "Automate supplier price lists",
    title: "Automate supplier price lists with import checks",
    description: "Plan a reliable price update from the first supplier file to final approval. Map product codes, run a test and decide how to handle missing prices.",
    heading: "Automate supplier price lists",
    intro: "Every Monday, a new file arrives. One supplier quotes prices per item and another quotes by the case. Before scheduling an import, decide which rows are safe to send to your inventory system.",
    example: {
      title: "Which price can you use in the shop?",
      columns: ["Supplier", "Code", "Pack", "Net cost"],
      rows: [
        ["North", "0472", "1 unit", "€3.80"],
        ["West", "B-18", "6 units", "€21.60"],
        ["West", "B-18", "12 units", "€39.60"],
      ],
      takeaway: "West uses one code for two pack sizes. The six-pack costs €3.60 per unit and the twelve-pack costs €3.30. If the order has no pack size, hold both rows for review.",
    },
    sections: [
      {
        title: "Decide which system controls each price",
        text: "Identify where your team maintains purchase prices. If the inventory system feeds the shop, the next sync may overwrite a change made directly in the shop. Trace each field from its source to its destination.",
        steps: [
          "Record the file format, currency, unit of pricing, effective date and delivery schedule for each supplier.",
          "Check whether each file includes the full catalogue or just the changes.",
          "Agree who decides how long the last confirmed price remains valid if a file fails to arrive.",
        ],
      },
      {
        title: "Map supplier codes to internal SKUs",
        text: "In this example, the combination of supplier, supplier item number and pack size identifies a row. Record an internal SKU and a unit conversion factor for each combination. Review every new match on the first run. Similar product names alone can easily lead to a mix-up between variants.",
      },
      {
        title: "Set exceptions aside before approval",
        text: "Process two consecutive files without writing any changes. Compare the results with your existing process. Flag duplicate keys, missing units and files with far fewer items than expected.",
        steps: [
          "Leave unchanged items out of the import file.",
          "Review new items, missing prices and unusual changes separately.",
          "Decide separately whether a change in cost warrants a new selling price.",
        ],
      },
      {
        title: "Start with a small group of products",
        text: "Save the current values. Approve a test run for a few items with clear matches and read the stored values back. Running the same file a second time should produce no further changes. Test how to reverse an incorrect update before approving the remaining items.",
      },
    ],
    question: "What does Nexlytic need for an initial review?",
    answer: "Tell us which shop and inventory systems you use, how many suppliers and products you have, and how often the prices change. Describe a typical exception. We can then assess whether a fixed import template will work or a custom integration would help. The free price checker compares two prepared lists in your browser without writing to your shop.",
  },
  {
    slug: "jtl-einkaufspreise-aktualisieren",
    label: "Purchase costs in JTL-Wawi",
    title: "Update JTL-Wawi purchase prices with JTL-Ameise",
    description: "Update supplier costs in JTL-Wawi by CSV. Check item numbers, map net purchase prices to the correct supplier and test the import in JTL-Ameise.",
    heading: "Update purchase prices in JTL-Wawi",
    intro: "One product in JTL-Wawi can have several suppliers, each with a different purchase price. When one supplier changes its terms, the new cost belongs on that supplier’s record alone. Check the match before you import.",
    example: {
      title: "Two suppliers for the same SKU",
      columns: ["SKU", "Supplier", "Item no.", "Net cost"],
      rows: [
        ["K-42", "North", "0071", "€8.00"],
        ["K-42", "South", "R-19", "€8.30"],
        ["K-42", "North, new", "0071", "€8.80"],
      ],
      takeaway: "North raises its price by 10%. South’s price stays at €8.30. Before switching suppliers, check minimum order quantities, shipping costs and lead times.",
    },
    sections: [
      {
        title: "Prepare one list per supplier",
        text: "Open an affected item in JTL-Wawi. On the supplier tab (“Lieferanten”), check the item number, currency and purchase price on file for the supplier. Export those values together with your internal SKU and keep an untouched copy.",
        steps: [
          "Filter the export to the supplier whose new price list you received.",
          "Save supplier item numbers as text. The code 0071 must keep all four digits.",
          "Compare both files by supplier item number in the price checker. First convert different pack sizes and currencies to the same unit in euros.",
        ],
      },
      {
        title: "Map the fields in JTL-Ameise",
        text: "The price checker produces a local report. Prepare a separate CSV for JTL containing only the approved changes. Back up the database before each import and pause JTL-Worker during the import.",
        steps: [
          "In JTL-Ameise, open the item data import under “Artikel” and “Artikeldaten”. Check the delimiter and header row in the preview.",
          "Select the supplier explicitly. Identify the item by that supplier’s item number or an internal SKU with a confirmed match.",
          "Assign the new value to the supplier’s net purchase price (“Netto-EK”). Leave selling prices and stock fields untouched.",
          "Select “Nur vorhandene aktualisieren” to update existing records only. Leave extra options off and make sure existing supplier links will be kept.",
        ],
      },
      {
        title: "Review the test run",
        text: "Start with a few rows, including one item supplied by two companies. Compare the number of expected updates with the report. Stop if a code returns several matches. After the test import, check both supplier prices on the item record itself. Once the figures are correct, process the remaining rows and restart JTL-Worker.",
      },
    ],
    question: "What if the new list is missing an item?",
    answer: "Ask the supplier whether the file contains the full catalogue or just price changes. An item missing from a partial list may still be available. Keep the existing stock level and supplier link until you know more.",
    sources: [
      { label: "JTL Guide · Importing item data (German)", url: "https://guide.jtl-software.com/jtl-wawi/jtl-ameise/artikeldaten-importieren/" },
      { label: "JTL Guide · Supplier records (German)", url: "https://guide.jtl-software.com/jtl-wawi/artikel/artikelstammdaten-lieferanten/" },
    ],
  },
  {
    slug: "shopify-preise-automatisch-aktualisieren",
    label: "Automate Shopify price updates",
    title: "Automatically update Shopify prices by variant",
    description: "Set Shopify prices by variant using a target margin. Map SKUs, set approval limits and test a change before writing prices through the API.",
    heading: "Automate Shopify price updates",
    intro: "Two sizes of the same product can cost different amounts to buy. A blanket increase would raise the price of a size that already earns enough. Decide when each variant qualifies for a change.",
    example: {
      title: "One jacket, three sizes, 40% target margin",
      columns: ["SKU", "New cost", "Price now", "Target"],
      rows: [
        ["J-S", "€42.00", "€75.00", "€70.00"],
        ["J-M", "€48.00", "€75.00", "€80.00"],
        ["J-L", "€57.00", "€75.00", "€95.00"],
      ],
      takeaway: "All amounts exclude VAT. If you only raise prices when the margin falls short, S stays at €75. M needs to sell for €80. Reaching the target for L would require a 26.67% increase.",
    },
    sections: [
      {
        title: "Decide which changes need approval",
        text: "Suppose your team allows automatic increases of up to 10% and reviews anything above that limit. The system can raise the price of M by 6.67%. L stays on the review list until someone decides. Set a threshold that fits your range.",
      },
      {
        title: "Match each variant before the first run",
        text: "Export your products from Shopify and save a dated copy. Check that the cost per item matches the previous purchase price. Compare all values excluding VAT. The Nexlytic price checker processes the lists in your browser and has no write access to Shopify.",
        steps: [
          "Map each supplier row to exactly one variant SKU. Hold back any rows with missing or duplicate codes.",
          "Record the Shopify product ID and variant ID for each SKU in your integration. Verify the match by size and colour.",
          "Check whether the shop expects tax-inclusive prices and whether individual markets have their own prices.",
        ],
      },
      {
        title: "Limit what the integration can change",
        text: "Recurring updates require a connected app or a custom integration. An authorised app can use productVariantsBulkUpdate in the GraphQL Admin API to update several variants of one product. Group approved variants by product ID. Set the price field explicitly and handle compare-at prices separately.",
      },
      {
        title: "Keep a record of each change",
        text: "Have the first run generate proposals only. Then try one product in a test shop. For each variant ID, log the old value, the new value and any errors. Read the stored prices back and check every size in the shop. If a correction is needed, restore the saved values for the affected variants only.",
      },
    ],
    question: "Can I upload a CSV with just a SKU and price instead?",
    answer: "Shopify’s product import needs more than these two columns. Start with a current Shopify export. Keep the URL handle, title and option columns for each variant. Missing option data can affect existing variants.",
    sources: [
      { label: "Shopify · Product CSV files", url: "https://help.shopify.com/en/manual/products/import-export/using-csv" },
      { label: "Shopify Dev · Updating product variants", url: "https://shopify.dev/docs/api/admin-graphql/latest/mutations/productVariantsBulkUpdate" },
      { label: "Shopify Dev · Variant price fields", url: "https://shopify.dev/docs/api/admin-graphql/latest/input-objects/ProductVariantsBulkInput" },
    ],
  },
  {
    slug: "woocommerce-preise-aktualisieren",
    label: "WooCommerce prices by CSV",
    title: "Update WooCommerce prices by CSV",
    description: "Change regular and sale prices in WooCommerce by CSV. Check variations, tax settings and the margin on active promotions before importing.",
    heading: "Update WooCommerce prices by CSV",
    intro: "Your regular price might protect the margin while a promotion sells the same item below cost. Before importing a CSV, check which price customers actually pay for each variation.",
    example: {
      title: "The cost of a live promotion",
      columns: ["SKU", "New cost", "Net price", "Margin"],
      rows: [
        ["T-01 regular", "€18.00", "€30.00", "40%"],
        ["T-01 sale", "€18.00", "€24.00", "25%"],
        ["T-02 sale", "€21.00", "€20.00", "−5%"],
      ],
      takeaway: "T-02 loses €1 per unit even before postage and fees. The two rows for T-01 show different prices for the same SKU. Test them in separate comparisons.",
    },
    sections: [
      {
        title: "Back up products and variations",
        text: "Back up the shop and export the affected products with all their variations. Keep the original file safe. Copy the ID, SKU, regular price, sale price and sale dates into your working file. For variable products, use each purchasable variation’s own identifier.",
      },
      {
        title: "Check the margin at the price customers pay",
        text: "Check the WooCommerce tax settings to see whether you enter prices including or excluding tax. The storefront may display them differently. Before comparing, convert both purchase and selling prices to euros excluding VAT.",
        steps: [
          "Match the previous purchase costs from your inventory system by SKU.",
          "Compare the file with the new supplier list in the price checker. Select the regular selling price excluding VAT first.",
          "Run a separate comparison for discounted items using the sale price excluding VAT. Include scheduled promotions too.",
        ],
      },
      {
        title: "Import approved prices only",
        text: "The local price checker produces a report. Prepare your import with the columns from the WooCommerce export and convert approved prices back to the tax basis the shop expects. If you only need to change the regular price, leave out the sale columns.",
        steps: [
          "On a copy of the shop, start with one simple product and one variation that is currently on sale.",
          "Open the CSV importer under Products and select the option to update existing products. Use a unique ID or SKU for matching.",
          "Check the mapping for the regular price and the sale price if needed. Skip all other fields except the identifier.",
          "After the import, compare prices in the product editor, on the product page and in the basket. Check a neighbouring variation that should have stayed the same.",
        ],
      },
    ],
    question: "What if the basket shows the wrong price?",
    answer: "Pause further imports. Check the selected variation and sale dates first, followed by coupons, discount rules and the tax display. If the amount is already wrong in the product editor, restore the affected items from the saved export.",
    sources: [
      { label: "WooCommerce · Product CSV importer and exporter", url: "https://woocommerce.com/document/product-csv-importer-exporter/" },
      { label: "WooCommerce · Product tax settings", url: "https://woocommerce.com/document/setting-up-taxes-in-woocommerce/" },
    ],
  },
];
