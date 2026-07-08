import Bewerbungsdashboard from "../components/Bewerbungsdashboard";


function Overview({
  bewerbungen,
  onHinzufuegen,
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
      onHinzufuegen={onHinzufuegen}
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