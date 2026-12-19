import { invitationContentSchema, parseContent, mergeContent } from "../src/lib/invitation-content";
import { stripTitles, generateSlug } from "../src/lib/invitation-schema";

// self-check konten & schema — jalankan: npx tsx scripts/self-check-content.ts
let fail = 0;
function check(name: string, cond: boolean) {
  if (!cond) fail++;
  console.log((cond ? "OK  " : "FAIL") + " " + name);
}

// 1. default
const d = invitationContentSchema.parse({});
check("default punya 6 section", Object.keys(d.sections).length === 6);
check("default version 1", d.version === 1);

// 2. korup -> fallback
const korup = parseContent({ version: 9, sections: "bukan objek" });
check("korup fallback ke default", korup.version === 1 && Object.keys(korup.sections).length === 6);

// 3. merge: section lama utuh, section baru masuk
const old = {
  version: 1,
  sections: {
    couple: {
      visible: true,
      data: {
        a: { fullName: "Rizky", photo: null, parents: "", bio: "" },
        b: { fullName: "Anisa", photo: null, parents: "", bio: "" },
      },
    },
  },
};
const merged = mergeContent(old, { event: { visible: false, data: { items: [] } } });
check("merge: couple lama utuh", merged.sections.couple.data.a.fullName === "Rizky");
check("merge: event baru masuk", merged.sections.event.visible === false);

// 4. ganti template TIDAK menyentuh content (kolom terpisah — uji logika merge)
const afterTheme = mergeContent(old, {});
check("ganti theme: content tetap utuh", mergeContent(afterTheme, {}).sections.couple.data.a.fullName === "Rizky");

// 5. URL non-supabase ditolak
const badPhoto = invitationContentSchema.safeParse({
  version: 1,
  sections: { gallery: { visible: true, data: { items: [{ url: "https://evil.com/x.jpg" }] } } },
});
check("URL non-supabase ditolak", !badPhoto.success);

// 6. slug strip gelar
check("strip gelar", stripTitles("Bapak Rizky dan Ibu Sari").includes("Rizky"));
const slug = generateSlug("Pernikahan", stripTitles("Bapak Eko"), stripTitles("Ibu Fani"));
check("slug tanpa gelar", !slug.includes("bapak") && !slug.includes("ibu"));

process.exit(fail ? 1 : 0);
