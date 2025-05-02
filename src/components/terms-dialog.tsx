"use client";

import { useState, useEffect } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface TermsDialogProps {
  forceShow?: boolean;
}

export function TermsDialog({ forceShow = false }: TermsDialogProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem("termsAccepted");
    if (forceShow || !hasAccepted) {
      setOpen(true);
    }
  }, [forceShow]);

  const acceptTerms = () => {
    localStorage.setItem("termsAccepted", "true");
    setOpen(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent className="sm:max-w-[700px] max-h-[70vh] overflow-y-auto bg-[#111111]/80 backdrop-blur-3xl border-neutral-800">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-bold text-white">
            Terms of Service
          </AlertDialogTitle>
          <AlertDialogDescription className="text-neutral-400">
            Please read these Terms of Service ("Terms") carefully before using
            any software ("Software") provided through Reble ("Company," "we,"
            or "us"). By accessing or using the Website or purchasing Software
            through Reble, you agree to be bound by these Terms. If you do not
            agree to these Terms, please do not proceed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="text-sm text-neutral-100 space-y-4 py-4">
          <p>
            <strong>Last updated:</strong> May 1, 2025
          </p>
          <p>
            These Terms of Service ("Terms") govern your use of software
            ("Software") provided through Reble ("Company", "we", or "us"). We
            act solely as a reseller and do not develop or own the Software.
          </p>

          <h3 className="font-semibold text-2xl underline">
            1. Role as Reseller
          </h3>
          <p>
            Reble acts solely as a reseller or distributor of third-party
            Software. We do not develop, maintain, or own the Software provided.
            All responsibilities related to functionality, updates, and legality
            of the Software remain with the original developers or licensors.
          </p>

          <h3 className="font-semibold text-2xl underline">2. License</h3>
          <p>
            Upon successful purchase, you are granted a limited, non-exclusive,
            non-transferable, and revocable license to use the Software strictly
            for personal, non-commercial purposes.
          </p>
          <p className="font-bold underline">You agree not to:</p>
          <ul className="list-disc pl-5">
            <li>
              Reverse engineer, decompile, or otherwise attempt to derive the
              source code of the Software.
            </li>
            <li>
              Share, resell, sublicense, or distribute license keys or access
              credentials.
            </li>
            <li>Modify, adapt, or create derivative works of the Software.</li>
            <li>
              Circumvent any security features or restrictions associated with
              the Software.
            </li>
          </ul>

          <h3 className="font-semibold text-2xl underline">
            3. Intellectual Property
          </h3>
          <p>
            All copyrights, trademarks, and intellectual property rights related
            to the Software are the sole property of their respective owners or
            licensors. Reble does not claim ownership over any third-party
            intellectual property.
          </p>
          <p>
            Game names, logos, and trademarks referenced on this site are the
            property of their respective owners and are used for identification
            purposes only. Reble is not affiliated with or endorsed by any game
            publisher or platform.
          </p>

          <h3 className="font-semibold text-2xl underline">
            4. Updates and Support
          </h3>
          <p>
            We may provide limited support for installation and usage of
            Software as needed. However, support and updates are ultimately the
            responsibility of the original software developers. Reble is not
            liable for upstream issues, discontinued products, or functionality
            changes beyond our control.
          </p>

          <h3 className="font-semibold text-2xl underline">
            5. Refund and Chargeback Policy
          </h3>
          <p>
            All sales are final. Due to the nature of digital goods, we do not
            offer refunds after purchase is completed.
          </p>
          <p className="font-bold underline">
            Initiating a chargeback after a successful payment will result in:
          </p>
          <ul className="list-disc pl-5">
            <li>Immediate revocation of your license and access.</li>
            <li>Permanent ban from all Reble services.</li>
            <li>Dispute of the chargeback through appropriate channels.</li>
          </ul>
          <p>We reserve the right to report fraudulent activity.</p>

          <h3 className="font-semibold text-2xl underline">6. Termination</h3>
          <p>
            You may stop using the Software at any time. We reserve the right to
            suspend or terminate your access at our discretion, including for
            violations of these Terms, suspected fraud, or abuse of our
            services.
          </p>

          <h3 className="font-semibold text-2xl underline">
            7. Access Restrictions
          </h3>
          <p>
            You are strictly prohibited from accessing or using our services if
            you are affiliated with the following organizations, including as an
            employee, contractor, representative, or affiliate:
          </p>
          <ul className="list-disc pl-5">
            <li>
              Ubisoft Entertainment, BattlEye Innovations, EasyAntiCheat Ltd,
              Epic Games, Inc., Embark Studios AB, Bohemia Interactive a.s,
              Facepunch Studios Ltd, Valve Corporation, Activision Blizzard,
              PUBG Corporation, Electronic Arts, Inc, Yager Development GmbH,
              Battlestate Games Ltd, Rockstar Games, Inc, Riot Games, Inc, and
              any other game developer or publisher.
            </li>
          </ul>

          <h3 className="font-semibold text-2xl underline">
            8. Disclaimer of Warranties
          </h3>
          <p>
            The Software is provided on an “as-is” and “as-available” basis.
            Reble makes no warranties or guarantees, express or implied,
            including merchantability, fitness for a particular purpose,
            accuracy, or reliability.
          </p>

          <h3 className="font-semibold text-2xl underline">
            9. Limitation of Liability
          </h3>
          <p>
            To the fullest extent permitted by law, Reble shall not be liable
            for any indirect, incidental, special, or consequential damages
            arising out of or related to the use or inability to use the
            Software, even if advised of the possibility of such damages.
          </p>

          <h3 className="font-semibold text-2xl underline">10. Privacy</h3>
          <p>
            We collect minimal data necessary to provide our services, such as
            email addresses and IP addresses for account management and fraud
            prevention. We do not sell or share your data with third parties,
            except as required by law.
          </p>

          <h3 className="font-semibold text-2xl underline">
            11. General Provisions
          </h3>
          <ul>
            <li>
              These Terms constitute the entire agreement between you and Reble.
            </li>
            <li>
              We reserve the right to modify or update these Terms at any time.
              Updates will be posted on our website and take effect upon
              publication.
            </li>
            <li>
              If any provision is found invalid or unenforceable, the remaining
              provisions will remain in full effect.
            </li>
            <li>
              No waiver of any term or condition shall be deemed a further or
              continuing waiver of such term or any other term.
            </li>
          </ul>

          <p>
            <strong>
              By continuing, purchasing or using Software through Reble, you
              confirm that you have read, understood, and agree to be bound by
              these Terms.
            </strong>
          </p>
        </div>
        <AlertDialogFooter>
          <AlertDialogAction
            onClick={acceptTerms}
            className="bg-white text-black hover:bg-neutral-200 hover:cursor-pointer"
          >
            Accept & Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
