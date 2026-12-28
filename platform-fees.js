/* True-cost platform fee notes (site v73, Dec 28, 2026).
   Verified against each platform's own published pricing/help pages
   on Dec 28, 2026:
   - ShowUp: joinshowup.io/pricing — organizers $0; vendor purchases
     carry a 5% platform fee added at checkout unless the organizer
     absorbs it; Stripe/Square processing is separate.
   - Eventeny: eventeny.com/product/pricing — applications 5% on the
     free Basic plan, 3% on paid plans, plus card processing;
     organizers may pass, split or absorb fees.
   - VendorsMap: vendorsmap.com/pricing — no VendorsMap fee on booth
     fees/application fees/tickets on any plan; Stripe card
     processing is separate and may be passed on as a service fee.
   - Square Canada: squareup.com/ca/en/pricing — standard online
     processing 2.8% + 30¢, deducted from the seller.
   - Jotform: jotform.com payment-form help — Jotform charges no
     transaction fee; the payment gateway's fee is separate.
   - Google Forms / Microsoft Forms: no native checkout/payment
     field; booth payment happens separately by the organizer's
     stated method.
   Detection reads ONLY the listing's How-to-apply text, so a source
   post merely mentioning a platform (or warning against one) never
   triggers a note. Unknown platform = no note, never a guess. */
(function () {
  var CHECKED = ' Platform pricing checked Dec 28, 2026.';
  var NOTES = [
    {
      name: 'ShowUp',
      domain: /(^|[^a-z])joinshowup\.io\b|(^|[^a-z])showup\.io\b/i,
      nameTest: /\bshowup\b/i,
      note: 'ShowUp adds a 5% platform fee to vendor purchases at checkout unless the organizer absorbs it. Card processing is separate — confirm the total before paying.' + CHECKED
    },
    {
      name: 'Eventeny',
      domain: /eventeny\.com\b/i,
      nameTest: /\beventeny\b/i,
      note: 'Eventeny charges a platform fee on applications — 5% on its free Basic plan, 3% on paid plans — plus card processing. The organizer may pass, split or absorb it, so confirm the total before paying.' + CHECKED
    },
    {
      name: 'VendorsMap',
      domain: /vendorsmap\.com\b/i,
      nameTest: /\bvendorsmap\b/i,
      note: 'VendorsMap charges no platform fee on booth fees. Stripe card processing is separate and the organizer may pass it to you as a service fee — confirm the total before paying.' + CHECKED
    },
    {
      name: 'Square',
      domain: /\.square\.site\b|squareup\.com\b/i,
      nameTest: /\bsquare site\b/i,
      note: 'This application is on the organizer\u2019s Square site. If you pay online through Square in Canada, Square\u2019s standard online processing is 2.8% + 30\u00a2, normally deducted from the organizer — confirm whether it is added to your total before paying.' + CHECKED
    },
    {
      name: 'Jotform',
      domain: /jotform\.com\b/i,
      nameTest: /\bjotform\b/i,
      note: 'Jotform does not add a transaction fee. If the form takes payment, the payment processor\u2019s fee is separate — confirm the total before paying.' + CHECKED
    },
    {
      name: 'Google Forms',
      domain: /forms\.gle\b|docs\.google\.com\/forms\b/i,
      nameTest: /\bgoogle form\b/i,
      note: 'Applications run through Google Forms, which does not take the booth payment itself — payment is separate, by the organizer\u2019s stated method. Confirm the total before paying.'
    },
    {
      name: 'Microsoft Forms',
      domain: /forms\.cloud\.microsoft\b|forms\.office\.com\b/i,
      nameTest: /\bmicrosoft form\b/i,
      note: 'Applications run through Microsoft Forms, which does not take the booth payment itself — payment is separate, by the organizer\u2019s stated method. Confirm the total before paying.'
    }
  ];

  function noteForApplyText(applyText) {
    var text = String(applyText || '');
    if (!text.trim()) return '';
    for (var i = 0; i < NOTES.length; i += 1) {
      if (NOTES[i].domain.test(text)) return NOTES[i].note;
      var nameMatch = text.match(NOTES[i].nameTest);
      if (nameMatch) {
        /* Anti-scam wording ("never uses Jotform") names a platform
           to warn against it — that is not the application route. */
        var before = text.slice(Math.max(0, nameMatch.index - 48), nameMatch.index);
        if (!/\b(never|not|no|n['\u2019]t|avoid|beware)\b[^.]*$/i.test(before)) {
          return NOTES[i].note;
        }
      }
    }
    return '';
  }

  /* Region cards only carry the raw description; pull the same
     How-to-apply line the calendar detail parser uses. */
  function noteForDescription(description) {
    var match = String(description || '').match(/^(?:How[-\s]to[-\s]apply|Apply):\s*(.+)$/im);
    return match ? noteForApplyText(match[1]) : '';
  }

  window.OVE_PLATFORM_FEES = {
    noteForApplyText: noteForApplyText,
    noteForDescription: noteForDescription,
    checked: 'Dec 28, 2026'
  };
})();
