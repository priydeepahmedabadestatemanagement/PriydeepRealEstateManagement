Priydeep Real Estate - UI/UX Enhancements

What's changed

- Animated hero with parallax background and quick counters that animate when the hero enters view.
- Smooth scrolling for in-page links.
- Scroll reveal animations for listing cards.
- Hover micro-interactions: image scale, card lift, and button ripple effect.
- Improved mobile navigation with ARIA attributes and accessible focus styles.

How to preview

1. Open `index.html` in your browser (double-click or serve with a static server).
2. Scroll the page to see reveal animations and counters animate when the hero comes into view.

Notes

- No external dependencies were added.
- If fonts don't match, consider adding Google Fonts reference in `index.html`.

Edge cases & testing

- Tested keyboard focus states for navigation and buttons.
- Counters handle small target values; if target is 0 counters stay at 0.

If you'd like, I can also:

- Add a lightweight build step and `package.json` to serve files locally.
- Replace placeholder images and tune animation timings.

Google Form & notifications (email + SMS)

1. Create a Google Form for enquiries (title, name, email, phone, message).
2. In the form editor click the three-dot menu → "Get pre-filled link", fill sample values and click "Get link" to see field names — but to post programmatically you need the form's `formResponse` URL and entry IDs:
   - Publish the form, then open the live form, right-click → Inspect and find the `<form>` element. Its `action` attribute looks like `https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse`.
   - Each input/textarea/select in the form will have a `name` like `entry.1234567890`. Note those entry IDs for the fields you want to map.
3. Edit `script.js` and set `GOOGLE_FORM_ACTION` to that `formResponse` URL and `GOOGLE_FORM_FIELDS` mapping to the entry IDs, e.g.:

```js
const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse";
const GOOGLE_FORM_FIELDS = {
  name: "entry.1234567890",
  email: "entry.0987654321",
  phone: "entry.1122334455",
  message: "entry.5566778899",
};
```

4. Google Forms: to receive email notifications, open the Responses tab in the Google Form → click the 3-dot menu → "Get email notifications for new responses" (this sends notifications to the form owner account).

   - If you want notifications to go to `bharuchatirth1794@gmail.com`, make sure that account owns the form or add it as a collaborator.

5. To forward form responses to SMS (phone `7984306558`) you have two reliable options:
   - IFTTT: Create an IFTTT applet: trigger = Google Forms "New response in spreadsheet" (Google Forms responses saved to a Sheet) → action = SMS or Notifications (IFTTT SMS service may require phone verification). Configure the applet to message `7984306558`.
   - Zapier: Create a Zap: trigger = Google Forms → action = SMS by Zapier or Twilio. This gives more control but may require a paid plan for SMS.

Fallback: If you don't want to configure Google Forms, the contact form will open your default email client (mailto) pre-filled and addressed to `bharuchatirth1794@gmail.com` so enquiries can still be sent. For automated delivery to your email and phone, Google Forms + IFTTT/Zapier is the recommended path.

If you'd like I can:

- Populate `script.js` with your Google Form action and entry IDs if you paste them here.
- Create an example Zapier/IFTTT recipe with sample mappings.

Quick visual update (added 2025-09-17):

- Animated hero wash (`.hero-gradient-anim`) and a subtle floating accent (`.floating-accent`) were added for depth.
- Listing cards now support pointer tilt (enabled via `data-tilt` on `.listing-item`).
- Staggered reveal delays applied to `.reveal` elements for smoother entrance animations.

To tweak intensities:

- Edit `--accent` colors in `style.css` to change the gradient tint.
- Adjust `gradientShift` duration or `.floating-accent` size/blur to increase/decrease subtlety.

## Run with F5 (VS Code)

- Open this project folder in VS Code.
- Press `F5` or open the Run view (left sidebar) and choose either "Launch index.html in Edge" or "Launch index.html in Chrome".
- VS Code will open `index.html` in the selected browser using a temporary user profile (no saved sessions) so you shouldn't see any username/password prompts from the browser.

If you still see a username/password prompt:

- Make sure you're not navigating to an external `http://localhost:...` URL requiring basic auth; the provided launch config opens the local `index.html` file directly.
- Try using a different configuration (Edge vs Chrome) in the Run dropdown.
- If your page makes fetch/XHR requests to a backend that requires auth, you'll need to update those requests or run the backend without auth.
