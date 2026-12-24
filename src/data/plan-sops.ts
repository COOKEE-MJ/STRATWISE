import type { RoadmapPhaseId } from "@/lib/workspace-data";

export type RowSop = {
  outcome: string;
  steps: string[];
  metrics: string[];
};

/**
 * Concrete, owner-facing standard operating procedures (Step 1..N) and
 * per-row target outcomes for every task across 30/60/90-day plans.
 */
export const PLAN_SOPS: Record<RoadmapPhaseId, RowSop[]> = {
  d30: [
    {
      outcome: "Move 35-45% of aging stock; recover Rs 48k-62k cash",
      steps: [
        "Pull a list of items sitting unsold for more than 90 days and sort by cash value tied up.",
        "Apply an 18% markdown tag on selected slow-moving racks and update the billing POS prices before opening.",
        "Place high-value clearance items near the front counter with clear 'Limited Stock' signage.",
        "Review unit sell-through after 7 days and mark down remaining stubborn items by another 5% if needed.",
      ],
      metrics: [
        "Units cleared vs. starting aging stock count",
        "Gross margin held above 26% on clearance sales",
        "Cash recovered deposited directly to working capital",
      ],
    },
    {
      outcome: "Preserve Rs 1.45L working capital immediately",
      steps: [
        "List all open or scheduled winter apparel purchase orders with delivery dates and amounts.",
        "Call or email each supplier to pause replenishment shipments for the next 30 days.",
        "Get written confirmation of the revised hold date and confirm zero cancellation fees.",
      ],
      metrics: [
        "Total purchase value paused (target: Rs 1.45L)",
        "Days of stock on hand held within 45-60 days",
        "Confirmed supplier pause acknowledgements logged",
      ],
    },
    {
      outcome: "Extend average payable terms by 15 days",
      steps: [
        "Identify your top 3 suppliers representing at least 60% of monthly inventory spend.",
        "Prepare your recent on-time payment history as proof of reliability before asking.",
        "Request extending net terms from 30 days to 45 or 60 days on upcoming restocks.",
        "Record agreed terms and due dates in your expense tracker to avoid accidental late fees.",
      ],
      metrics: [
        "Weighted average payable days (target: 45+ days)",
        "Monthly cash outflow smoothed across billing cycles",
        "Zero late-payment penalties incurred",
      ],
    },
    {
      outcome: "Lift average basket value by Rs 180-250",
      steps: [
        "Select 3 best-selling everyday basics that customers already buy reliably every week.",
        "Pair 1 slow-moving seasonal piece with each basic at a single combined bundle price.",
        "Brief sales staff on a 1-sentence recommendation script to mention at the trial room or counter.",
      ],
      metrics: [
        "Bundle attach rate (% of daily bills including a bundle)",
        "Slow-moving units cleared without standalone steep discounts",
        "Average order value compared to prior 4-week baseline",
      ],
    },
    {
      outcome: "Catch margin leaks within 7 days of occurrence",
      steps: [
        "Every Sunday evening, total units cleared, gross profit earned, and remaining stock value.",
        "Compare actual weekly cash recovered against your Day 30 target pace.",
        "Adjust discounts or bundle pairings for the upcoming week based on what sold fastest.",
      ],
      metrics: [
        "Weekly cash recovery run rate vs. Rs 1.45L goal",
        "Blended gross margin maintained vs. 31.2% baseline",
        "Inventory turnover trend toward 2.1x",
      ],
    },
  ],
  d60: [
    {
      outcome: "Lift Tuesday-Thursday footfall by 10-14%",
      steps: [
        "Pick 2 low-cost accessories or add-on items to pair with core weekday staples.",
        "Schedule a Tuesday-to-Thursday combo offer across storefront signage and WhatsApp broadcasts.",
        "Track weekday bill count separately from weekend traffic to measure the true lift.",
      ],
      metrics: [
        "Mid-week daily transaction count vs. prior month",
        "Average weekday basket value growth",
        "Incremental gross profit after promo discount",
      ],
    },
    {
      outcome: "Improve purchase unit cost by 2-4%",
      steps: [
        "Benchmark unit prices and lead times from at least 2 alternate suppliers per core category.",
        "Negotiate volume-tier rebates or smaller minimum order quantities (MOQs) with current vendors.",
        "Lock updated pricing sheets for the upcoming season before placing bulk orders.",
      ],
      metrics: [
        "Average unit cost change across top 20 SKUs",
        "Lead-time reliability (% deliveries on schedule)",
        "Minimum order size reduced where stock moves slowly",
      ],
    },
    {
      outcome: "Recover +1.5 pts margin from ad reallocation",
      steps: [
        "Review last 30 days of ad spend by channel and pause campaigns with low in-store redemptions.",
        "Redirect Rs 30,000 into targeted repeat-customer SMS/WhatsApp offers with unique coupon codes.",
        "Count redemptions weekly to verify cost per returning customer stays below Rs 180.",
      ],
      metrics: [
        "Coupon redemption rate on weekday offers",
        "Cost per repeat visit vs. paid ad cost per visit",
        "Repeat purchase rate moving from 14% toward 18%",
      ],
    },
    {
      outcome: "Cut top-line stockouts below 5%",
      steps: [
        "Identify your top 15 fast-moving SKUs that generate the majority of steady weekend revenue.",
        "Set simple reorder triggers based on 14 days of average sales plus supplier delivery time.",
        "Review low-stock alerts every Monday and reorder before shelf count drops below safety stock.",
      ],
      metrics: [
        "Out-of-stock incidents on top 15 SKUs",
        "Inventory turnover trending toward 2.3x",
        "Cash tied up in non-core stock reduced",
      ],
    },
    {
      outcome: "Lock in repeatable margin gains (+3.2 pts pace)",
      steps: [
        "Compile 60-day actual gross margin, average order value, and weekday sales against baseline.",
        "Flag which promotions delivered net profit rather than just higher bill counts.",
        "Retire underperforming offers and document winning combos for the 90-day scale phase.",
      ],
      metrics: [
        "Gross margin progress toward 34.4-35.0%",
        "Net profit per weekday vs. prior 60 days",
        "Documented playbook of top 3 winning offers",
      ],
    },
  ],
  d90: [
    {
      outcome: "Raise repeat customer share to 22-25%",
      steps: [
        "Enroll repeat buyers into a simple points or next-visit voucher program at checkout.",
        "Send a personalized thank-you and 30-day return nudge to buyers of core categories.",
        "Review redemption frequency every two weeks and adjust reward thresholds to protect margin.",
      ],
      metrics: [
        "90-day repeat purchase rate vs. 14% baseline",
        "Loyalty member average order value vs. walk-ins",
        "Discount cost kept under 4% of repeat revenue",
      ],
    },
    {
      outcome: "Grow profitable category revenue by 12-18%",
      steps: [
        "Rank product lines by gross margin and sell-through speed to isolate clear winners.",
        "Shift 15-20% of shelf space from slow sellers to top-performing high-margin items.",
        "Test 2 fresh complementary items in small trial batches before committing large budgets.",
      ],
      metrics: [
        "Sales per square foot for refreshed display zones",
        "Sell-through rate on new trial items within 30 days",
        "Overall store gross margin sustained near 35%",
      ],
    },
    {
      outcome: "Cut recurring operating waste by 5-8%",
      steps: [
        "List top monthly fixed and variable expenses including packaging, utilities, and staffing hours.",
        "Match peak staff shifts to actual weekend and late-afternoon footfall patterns.",
        "Renegotiate recurring service or packaging contracts that have not been reviewed in 12 months.",
      ],
      metrics: [
        "Operating expense as % of monthly sales",
        "Staffing cost per transaction on weekdays",
        "Monthly recurring savings captured in cash flow",
      ],
    },
    {
      outcome: "Build 45-day cash reserve buffer",
      steps: [
        "Set aside a fixed percentage of recovered clearance cash into a separate reserve account.",
        "Maintain a rolling 90-day forecast comparing actual cash inflows against planned commitments.",
        "Require owner sign-off before drawing down reserve funds for expansion or bulk buys.",
      ],
      metrics: [
        "Days of operating expenses covered by cash reserve",
        "Actual vs. forecasted 90-day net cash flow",
        "Zero unplanned short-term borrowing required",
      ],
    },
    {
      outcome: "Verify 90-day ROI & plan next cycle",
      steps: [
        "Measure total revenue lift, margin change, and cash unlocked across all 90 days.",
        "Compare actual results against the original baseline and stated assumptions.",
        "Select the top 3 proven actions to standardize and set fresh targets for the next quarter.",
      ],
      metrics: [
        "90-day promotion ROI vs. target hurdle",
        "Inventory turnover target check (2.6x goal)",
        "Approved priority list for the next 90-day cycle",
      ],
    },
  ],
};
