"use client";
import { useState } from "react";
import {saveAudienceChoice} from "../../lib/site-events";
export default function CookiePreferences() {
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);
  return (
    <section id="preferences" className="cookie-preferences">
      <h2>Your cookie preferences</h2>
      <div className="cookie-row">
        <div>
          <strong>Necessary account storage</strong>
          <p>
            Authentication, session refresh and security when you use account
            services.
          </p>
        </div>
        <span>Always required for sign-in</span>
      </div>
      <div className="cookie-row">
        <div>
          <strong>Optional analytics & advertising</strong>
          <p>
            Optional audience measurement runs only after your consent. Use the
            measurement controls below to allow it or withdraw. Advertising tracking is not used.
          </p>
        </div>
        <span>Off unless you choose to allow measurement</span>
      </div>
      <p className="form-note">
        Saving records your necessary-only preference on this browser. It does
        not enable tracking or change Stripe’s separate hosted-service settings.
      </p>
      <button
        className="button secondary"
        onClick={() => {
          try {
            localStorage.setItem(
              "obtriq:privacy",
              JSON.stringify({
                version: 1,
                optional: false,
                savedAt: new Date().toISOString(),
              }),
            );
            saveAudienceChoice("no");
            setSaved(true);
            setError(false);
          } catch {
            setError(true);
          }
        }}
      >
        Save necessary-only preference
      </button>
      {saved && (
        <p role="status" className="form-message">
          Your necessary-only preference is saved.
        </p>
      )}
      {error && (
        <p role="alert">
          Your browser could not save this preference. Optional tracking remains
          off.
        </p>
      )}
    </section>
  );
}
