import { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';
import { InvestmentForm, LoanForm } from './GetStartedForms.jsx';

/**
 * Investment enquiry · Modal and Loan enquiry · Modal (Figma).
 * The same form components as the homepage tabs, shown as a popup from Learn, For parents, My Gullak and the footer.
 */
export default function EnquiryDialog({ kind, note, onClose, onExited }) {
  const fullScreen = useMediaQuery('(max-width:767.98px)');
  // Keep the last form mounted while the dialog fades out.
  const [shown, setShown] = useState(kind);
  useEffect(() => {
    if (kind) setShown(kind);
  }, [kind]);
  const Form = shown === 'loan' ? LoanForm : InvestmentForm;

  return (
    <Dialog
      open={Boolean(kind)}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth={false}
      aria-labelledby="enquiry-title"
      slotProps={{ transition: { onExited } }}
      className="gk-dialog"
    >
      <div className="dialog-body">
        <IconButton className="dialog-close" aria-label="Close" onClick={onClose}>×</IconButton>
        {note && <p className="dialog-note">{note}</p>}
        <Form titleId="enquiry-title" onDone={onClose} />
      </div>
    </Dialog>
  );
}
