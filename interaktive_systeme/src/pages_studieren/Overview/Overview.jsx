import Bewerbungsdashboard from "../components/Bewerbungsdashboard";


function Overview({
  bewerbungen,
  onPrioritaetAendern,
  vertiefungen,
  onBereichSpaeterVerschieben,
  onBereichReaktivieren,
  onBereichAlsBestandenMarkieren,
  onBereichAlsNichtBestandenMarkieren,
}) {
  return (
    <Bewerbungsdashboard
      bewerbungen={bewerbungen}
      onPrioritaetAendern={onPrioritaetAendern}
      vertiefungen={vertiefungen}
      onBereichSpaeterVerschieben={onBereichSpaeterVerschieben}
      onBereichReaktivieren={onBereichReaktivieren}
      onBereichAlsBestandenMarkieren={
        onBereichAlsBestandenMarkieren
      }
      onBereichAlsNichtBestandenMarkieren={
        onBereichAlsNichtBestandenMarkieren
      }
    />
  );
}

export default Overview;