import favicons from "../src";
import { logo_png } from "./util";

it("should not prefer any related applications by default", async () => {
  expect.assertions(3);

  const result = await favicons(logo_png, {
    output: { images: false, html: false },
  });
  const manifestFile = result.files.find(
    (file) => file.name === "manifest.webmanifest",
  );

  expect(manifestFile).toBeDefined();

  const manifest = JSON.parse(manifestFile.contents);

  expect(manifest).toBeDefined();
  expect(manifest).not.toHaveProperty("prefer_related_applications");
});

it("should list preferrable related applications", async () => {
  expect.assertions(4);

  const relatedApplications = [
    {
      platform: "play",
      url: "https://play.google.com/store/apps/details?id=com.example.app1",
      id: "com.example.app1",
    },
    {
      platform: "itunes",
      url: "https://itunes.apple.com/app/example-app1/id123456789",
    },
  ];
  const result = await favicons(logo_png, {
    preferRelatedApplications: true,
    relatedApplications,
    output: { images: false, html: false },
  });
  const manifestFile = result.files.find(
    (file) => file.name === "manifest.webmanifest",
  );

  expect(manifestFile).toBeDefined();

  const manifest = JSON.parse(manifestFile.contents);

  expect(manifest).toBeDefined();
  expect(manifest).toHaveProperty("prefer_related_applications");
  expect(manifest.related_applications).toStrictEqual(relatedApplications);
});

it("should allow a manifest id distinct from the start URL", async () => {
  expect.assertions(2);

  const result = await favicons(logo_png, {
    id: "/app",
    start_url: "/app?source=homescreen",
    output: { images: false, html: false },
  });
  const manifestFile = result.files.find(
    (file) => file.name === "manifest.webmanifest",
  );

  const manifest = JSON.parse(manifestFile.contents);
  expect(manifest.id).toBe("/app");
  expect(manifest.start_url).toBe("/app?source=homescreen");
});

it("should allow renaming of manifest", async () => {
  expect.assertions(2);

  const result = await favicons(logo_png, {
    output: { images: false, html: false },
  });
  const filenames = result.files.map((file) => file.name);

  expect(new Set(filenames)).toEqual(
    new Set([
      "manifest.webmanifest",
      "browserconfig.xml",
      "yandex-browser-manifest.json",
    ]),
  );

  const result2 = await favicons(logo_png, {
    output: { images: false, html: false },
    files: {
      android: { manifestFileName: "android-manifest.webmanifest" },
      windows: { manifestFileName: "windows-browserconfig.xml" },
      yandex: { manifestFileName: "yandex-manifest.json" },
    },
  });
  const filenames2 = result2.files.map((file) => file.name);

  expect(new Set(filenames2)).toEqual(
    new Set([
      "android-manifest.webmanifest",
      "windows-browserconfig.xml",
      "yandex-manifest.json",
    ]),
  );
});
