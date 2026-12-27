import type { PlatformName } from "../platforms";

export interface IconSize {
  readonly width: number;
  readonly height: number;
}

export interface IconOptions {
  readonly sizes: IconSize[];
  readonly offset?: number;
  readonly background?: string | boolean;
  readonly transparent: boolean;
  readonly rotate: boolean;
  readonly purpose?: string;
  readonly pixelArt?: boolean;
}

export interface NamedIconOptions extends IconOptions {
  readonly name: string;
}

export interface FileOptions {
  readonly manifestFileName?: string;
}

export interface ShortcutOptions {
  readonly name: string;
  readonly short_name?: string | undefined;
  readonly description?: string | undefined;
  readonly url: string;
  readonly icon?: string | Buffer | (string | Buffer)[] | undefined;
}

export interface Application {
  readonly platform?: string;
  readonly url?: string;
  readonly id?: string;
}

export interface OutputOptions {
  readonly images?: boolean | undefined;
  readonly files?: boolean | undefined;
  readonly html?: boolean | undefined;
}

export interface FaviconOptions {
  readonly path?: string;
  readonly appName?: string;
  readonly appShortName?: string;
  readonly appDescription?: string;
  readonly developerName?: string;
  readonly developerURL?: string;
  readonly cacheBustingQueryParam?: string | null;
  readonly dir?: string;
  readonly lang?: string;
  readonly background?: string;
  readonly theme_color?: string;
  readonly appleStatusBarStyle?: string;
  readonly display?: string;
  readonly orientation?: string;
  readonly id?: string;
  readonly scope?: string;
  readonly start_url?: string;
  readonly version?: string;
  readonly pixel_art?: boolean;
  readonly loadManifestWithCredentials?: boolean;
  readonly manifestRelativePaths?: boolean;
  readonly manifestMaskable?: boolean | string | Buffer | (string | Buffer)[];
  readonly preferRelatedApplications?: boolean;
  readonly relatedApplications?: Application[];
  readonly icons?:
    Partial<Record<PlatformName, IconOptions | boolean | string[]>> | undefined;
  readonly files?: Record<PlatformName, FileOptions>;
  readonly shortcuts?: ShortcutOptions[] | undefined;
  readonly output?: OutputOptions;
}

export type FullFaviconOptions = Omit<FaviconOptions, "icons" | "output"> & {
  readonly icons: Record<PlatformName, IconOptions | boolean | string[]>;
  readonly output: OutputOptions;
};

export const defaultOptions: FullFaviconOptions = {
  path: "/",
  appName: undefined,
  appShortName: undefined,
  appDescription: undefined,
  developerName: undefined,
  developerURL: undefined,
  cacheBustingQueryParam: null,
  dir: "auto",
  lang: "en-US",
  background: "#fff",
  theme_color: "#fff",
  appleStatusBarStyle: "black-translucent",
  display: "standalone",
  orientation: "any",
  start_url: "/?homescreen=1",
  version: "1.0",
  pixel_art: false,
  loadManifestWithCredentials: false,
  manifestRelativePaths: false,
  manifestMaskable: false,
  preferRelatedApplications: false,
  icons: {
    android: true,
    appleIcon: true,
    appleStartup: true,
    favicons: true,
    windows: true,
    yandex: true,
  },
  output: {
    images: true,
    files: true,
    html: true,
  },
};
