import type { HomeAssistant } from "./types";

type Dict = Record<string, string>;

const en: Dict = {
  just_now: "just now",
  unavailable: "Unavailable",
  missing_entity: "Entity not found: {entity}",
  pick_entity: "Pick an entity in the editor",

  // Editor
  ed_entity: "Entity",
  ed_name: "Name",
  ed_icon: "Icon",
  ed_color: "Colour while on",
  ed_vertical: "Icon above the name",
  ed_state_content: "Line under the name",
  ed_info_entities: "Also show the state of",
  ed_features: "Features: sliders and controls under the tile (YAML, the same as the native tile card's features)",
  ed_content_state: "State",
  ed_content_last_changed: "Last changed",
  ed_content_last_updated: "Last updated",
  ed_tap_action: "Tap",
  ed_hold_action: "Hold",
  ed_double_tap_action: "Double tap",
  ed_icon_tap_action: "Tap on the icon",
  ed_section_tile: "Tile",
  ed_section_interactions: "Interactions",
  ed_section_actions: "Buttons",
  ed_action_entity: "Options from",
  ed_columns: "Buttons per row",
  ed_show_names: "Show names",
  ed_hide_actions_when_off: "Hide buttons while off",
  ed_option: "Option",
  ed_action_n: "Button {n}",
  ed_add_action: "Add button",
  ed_remove: "Remove",
  ed_move_up: "Up",
  ed_move_down: "Down",
  ed_auto_hint: "One button per option of {entity}. Add or customise to choose your own.",
  ed_auto_none: "Add buttons that set an option, run a scene or script, toggle an entity or do any action.",
  ed_customize: "Customise these buttons",
  ed_actions_hint: "A button with an option sets it on its entity (or on “Options from”). Without an option it toggles or runs its entity.",
  ed_section_rows: "More rows of buttons",
  ed_rows_hint: "Each row takes its buttons from its own entity: the mode on top, the fan level under it.",
  ed_row_n: "Row {n}",
  ed_add_row: "Add a row",
  ed_row_none: "Pick “Options from” for one button per option, or add buttons of your own.",
};

const el: Dict = {
  just_now: "μόλις τώρα",
  unavailable: "Μη διαθέσιμο",
  missing_entity: "Δεν βρέθηκε η οντότητα: {entity}",
  pick_entity: "Διάλεξε οντότητα στον επεξεργαστή",

  ed_entity: "Οντότητα",
  ed_name: "Όνομα",
  ed_icon: "Εικονίδιο",
  ed_color: "Χρώμα όταν είναι αναμμένο",
  ed_vertical: "Εικονίδιο πάνω από το όνομα",
  ed_state_content: "Γραμμή κάτω από το όνομα",
  ed_info_entities: "Δείξε και την κατάσταση των",
  ed_features: "Λειτουργίες: sliders και χειριστήρια κάτω από το πλακίδιο (YAML, ίδιο με τα features της κανονικής κάρτας tile)",
  ed_content_state: "Κατάσταση",
  ed_content_last_changed: "Τελευταία αλλαγή",
  ed_content_last_updated: "Τελευταία ενημέρωση",
  ed_tap_action: "Πάτημα",
  ed_hold_action: "Παρατεταμένο πάτημα",
  ed_double_tap_action: "Διπλό πάτημα",
  ed_icon_tap_action: "Πάτημα στο εικονίδιο",
  ed_section_tile: "Πλακίδιο",
  ed_section_interactions: "Αλληλεπιδράσεις",
  ed_section_actions: "Κουμπιά",
  ed_action_entity: "Επιλογές από",
  ed_columns: "Κουμπιά ανά σειρά",
  ed_show_names: "Εμφάνιση ονομάτων",
  ed_hide_actions_when_off: "Κρύψε τα κουμπιά όταν είναι σβηστό",
  ed_option: "Επιλογή",
  ed_action_n: "Κουμπί {n}",
  ed_add_action: "Προσθήκη κουμπιού",
  ed_remove: "Αφαίρεση",
  ed_move_up: "Πάνω",
  ed_move_down: "Κάτω",
  ed_auto_hint: "Ένα κουμπί για κάθε επιλογή του {entity}. Πρόσθεσε ή προσάρμοσε για να διαλέξεις τα δικά σου.",
  ed_auto_none: "Πρόσθεσε κουμπιά που αλλάζουν μια επιλογή, τρέχουν σκηνή ή script, ανάβουν/σβήνουν μια οντότητα ή κάνουν οποιαδήποτε ενέργεια.",
  ed_customize: "Προσάρμοσε αυτά τα κουμπιά",
  ed_actions_hint: "Ένα κουμπί με επιλογή την ορίζει στην οντότητά του (ή στο «Επιλογές από»). Χωρίς επιλογή ανάβει/σβήνει ή τρέχει την οντότητά του.",
  ed_section_rows: "Περισσότερες σειρές κουμπιών",
  ed_rows_hint: "Κάθε σειρά παίρνει τα κουμπιά της από τη δική της οντότητα: η λειτουργία πάνω, η ταχύτητα ανεμιστήρα από κάτω.",
  ed_row_n: "Σειρά {n}",
  ed_add_row: "Προσθήκη σειράς",
  ed_row_none: "Διάλεξε «Επιλογές από» για ένα κουμπί ανά επιλογή, ή πρόσθεσε δικά σου κουμπιά.",
};

const fr: Dict = {
  just_now: "à l'instant",
  unavailable: "Indisponible",
  missing_entity: "Entité introuvable : {entity}",
  pick_entity: "Choisissez une entité dans l'éditeur",

  // Editor
  ed_entity: "Entité",
  ed_name: "Nom",
  ed_icon: "Icône",
  ed_color: "Couleur quand allumé",
  ed_vertical: "Icône au-dessus du nom",
  ed_state_content: "Ligne sous le nom",
  ed_info_entities: "Afficher aussi l'état de",
  ed_features: "Fonctions : curseurs et commandes sous la tuile (YAML, comme les « features » de la carte tuile native)",
  ed_content_state: "État",
  ed_content_last_changed: "Dernier changement",
  ed_content_last_updated: "Dernière mise à jour",
  ed_tap_action: "Toucher",
  ed_hold_action: "Appui long",
  ed_double_tap_action: "Double toucher",
  ed_icon_tap_action: "Toucher l'icône",
  ed_section_tile: "Tuile",
  ed_section_interactions: "Interactions",
  ed_section_actions: "Boutons",
  ed_action_entity: "Options de",
  ed_columns: "Boutons par rangée",
  ed_show_names: "Afficher les noms",
  ed_hide_actions_when_off: "Masquer les boutons quand éteint",
  ed_option: "Option",
  ed_action_n: "Bouton {n}",
  ed_add_action: "Ajouter un bouton",
  ed_remove: "Retirer",
  ed_move_up: "Monter",
  ed_move_down: "Descendre",
  ed_auto_hint: "Un bouton par option de {entity}. Ajoutez ou personnalisez pour choisir les vôtres.",
  ed_auto_none: "Ajoutez des boutons qui règlent une option, lancent une scène ou un script, basculent une entité ou font n'importe quelle action.",
  ed_customize: "Personnaliser ces boutons",
  ed_actions_hint: "Un bouton avec une option la règle sur son entité (ou sur « Options de »). Sans option, il bascule ou lance son entité.",
  ed_section_rows: "Autres rangées de boutons",
  ed_rows_hint: "Chaque rangée prend ses boutons de sa propre entité : le mode en haut, la vitesse du ventilateur en dessous.",
  ed_row_n: "Rangée {n}",
  ed_add_row: "Ajouter une rangée",
  ed_row_none: "Choisissez « Options de » pour un bouton par option, ou ajoutez vos propres boutons.",
};

const de: Dict = {
  just_now: "gerade eben",
  unavailable: "Nicht verfügbar",
  missing_entity: "Entität nicht gefunden: {entity}",
  pick_entity: "Wähle im Editor eine Entität aus",

  // Editor
  ed_entity: "Entität",
  ed_name: "Name",
  ed_icon: "Symbol",
  ed_color: "Farbe bei „An“",
  ed_vertical: "Symbol über dem Namen",
  ed_state_content: "Zeile unter dem Namen",
  ed_info_entities: "Zusätzlich den Zustand anzeigen von",
  ed_features: "Funktionen: Regler und Bedienelemente unter der Kachel (YAML, wie die „features“ der Standard-Kachelkarte)",
  ed_content_state: "Zustand",
  ed_content_last_changed: "Zuletzt geändert",
  ed_content_last_updated: "Zuletzt aktualisiert",
  ed_tap_action: "Tippen",
  ed_hold_action: "Halten",
  ed_double_tap_action: "Doppeltippen",
  ed_icon_tap_action: "Tippen auf das Symbol",
  ed_section_tile: "Kachel",
  ed_section_interactions: "Interaktionen",
  ed_section_actions: "Schaltflächen",
  ed_action_entity: "Optionen von",
  ed_columns: "Schaltflächen pro Zeile",
  ed_show_names: "Namen anzeigen",
  ed_hide_actions_when_off: "Schaltflächen ausblenden, wenn aus",
  ed_option: "Option",
  ed_action_n: "Schaltfläche {n}",
  ed_add_action: "Schaltfläche hinzufügen",
  ed_remove: "Entfernen",
  ed_move_up: "Hoch",
  ed_move_down: "Runter",
  ed_auto_hint: "Eine Schaltfläche pro Option von {entity}. Füge welche hinzu oder passe sie an, um eigene zu wählen.",
  ed_auto_none: "Füge Schaltflächen hinzu, die eine Option setzen, eine Szene oder ein Skript starten, eine Entität umschalten oder eine beliebige Aktion ausführen.",
  ed_customize: "Diese Schaltflächen anpassen",
  ed_actions_hint: "Eine Schaltfläche mit Option setzt diese bei ihrer Entität (oder bei „Optionen von“). Ohne Option schaltet sie ihre Entität um oder führt sie aus.",
  ed_section_rows: "Weitere Schaltflächenzeilen",
  ed_rows_hint: "Jede Zeile bezieht ihre Schaltflächen von einer eigenen Entität: oben der Modus, darunter die Lüfterstufe.",
  ed_row_n: "Zeile {n}",
  ed_add_row: "Zeile hinzufügen",
  ed_row_none: "Wähle „Optionen von“ für eine Schaltfläche pro Option oder füge eigene Schaltflächen hinzu.",
};

const LANGS: Record<string, Dict> = { en, el, fr, de };

export function localize(
  hass: HomeAssistant | undefined,
  key: string,
  vars: Record<string, string | number> = {}
): string {
  const lang = language(hass);
  let s = LANGS[lang]?.[key] ?? en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

export function language(hass?: HomeAssistant): string {
  return (hass?.locale?.language || hass?.language || "en").split("-")[0];
}

/** "3 minutes ago", "yesterday", localised by the browser. Same as Home Pulse Card. */
export function relativeTime(hass: HomeAssistant | undefined, iso: string, now = Date.now()): string {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return "";
  const secs = Math.round((t - now) / 1000);
  if (Math.abs(secs) < 45) return localize(hass, "just_now");
  const fmt = new Intl.RelativeTimeFormat(hass?.locale?.language || hass?.language || "en", { numeric: "auto" });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, size] of units) if (Math.abs(secs) >= size) return fmt.format(Math.round(secs / size), unit);
  return fmt.format(Math.round(secs / 60), "minute");
}
