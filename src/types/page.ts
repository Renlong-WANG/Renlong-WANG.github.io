import type { Author } from './publication';

export interface BasePageConfig {
    type: 'about' | 'publication' | 'card' | 'text' | 'research';
    title: string;
    description?: string;
}

export interface PublicationPageConfig extends BasePageConfig {
    type: 'publication';
    source: string;
    drafts?: string;
}

export interface TextPageConfig extends BasePageConfig {
    type: 'text';
    source: string;
}

export interface ResearchAreaConfig {
    id: string;
    title: string;
    description: string;
    keywords: string[];
}

export interface ResearchPageConfig extends BasePageConfig {
    type: 'research';
    publications?: string;
    drafts?: string;
    areas: ResearchAreaConfig[];
}

export interface CardItem {
    title: string;
    subtitle?: string;
    date?: string;
    author?: string;
    authors?: Author[];
    presentation?: string;
    award?: string;
    index?: string;
    quartile?: string;
    abs?: string | number;
    impactFactor?: number | string;
    impact_factor?: number | string;
    content?: string;
    tags?: string[];
    link?: string;
    image?: string;
    selected?: boolean;
}

export interface CardPageConfig extends BasePageConfig {
    type: 'card';
    items: CardItem[];
}
