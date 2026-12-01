// Product logos and public repositories, keyed by the slug a product shares
// across its service page and its case-study page. A product's repository link
// shows on both pages only when `repo` is set, so publishing one is a one-line
// change here.

export interface ProductBrand {
  logo: {
    /** The 1x and 2x WebP files; the 1x width and height reserve the space. */
    webp: string;
    webp2x: string;
    avif: string;
    avif2x: string;
    width: number;
    height: number;
    alt: string;
  };
  /** The public repository. Leave unset while the repository is private. */
  repo?: string;
}

export const productBrands: Record<string, ProductBrand> = {
  "ai-software-factory": {
    logo: {
      webp: "/images/factory/logo-434.webp",
      webp2x: "/images/factory/logo-868.webp",
      avif: "/images/factory/logo-434.avif",
      avif2x: "/images/factory/logo-868.avif",
      width: 434,
      height: 139,
      alt: "IcodeNet AI Software Factory",
    },
    // The repository is private. When it is public, uncomment the next line.
    // repo: "https://github.com/IcodeNet/ai-software-factory",
  },
};
