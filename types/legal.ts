export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  listItems?: string[];
};

export type LegalDocument = {
  title: string;
  lastUpdatedLabel: string;
  intro?: string[];
  notice?: string;
  sections: LegalSection[];
};
