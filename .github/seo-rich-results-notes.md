# SEO / Rich Results – kontrola 27.12.2026.

- Sajt ima 182 kanonske HTML stranice i 7 starih preusmerenja, plus 404. Sačuvati stabilne URL-ove i izostaviti preusmerenja/404 iz sitemap-a.
- Na svakoj kanonskoj stranici: jedinstven title/description, jedan H1, canonical, robots, OG i Twitter meta tagovi sa stvarnom slikom i postojećim ALT opisom. BreadcrumbList na unutrašnjim stranicama; FAQ samo za odgovore vidljive u HTML-u. 
- Product: postojeća ponuda kataloga je na upit; bez javne potvrđene cene, valjane ponude ili ocene nema uslova za Google product snippet. Ne dodavati lažne cene, zalihe ni ocene; konkretni modeli su opisani u postojećim WebPage/Thing entitetima. Kada se javno objavi stvarna cena/ponuda ili stvarna ocena za taj proizvod, dodati Product + odgovarajući Offer/Review/AggregateRating i proveriti Google Rich Results Test.
- Video: originalni Instagram iframe postoji, ali ne i potvrđen uploadDate ili stvarni reprezentativni thumbnail. Kataloška slika nije video thumbnail. Uvesti VideoObject i video sitemap tek kada se pribave potvrđeni podaci za svaki originalni snimak.
- FAQ schema može da opisuje stvarni sadržaj; Google FAQ rich results namenjeni su prvenstveno autoritativnim zdravstvenim i državnim sajtovima.
- llms.txt i llms-full.txt su dobrovoljni tekstualni indeksi. Google Search ih ne koristi kao poseban signal. Primarni HTML, kvalitet sadržaja, linkovi, indeksiranje i stvarna dokumentacija su prioritet.
- Sitemaps sačuvani; ne menjati lastmod samo radi promene meta tagova. Robots već dozvoljava pretrazi i relevantnim AI crawlerima pristup.
- Automatska kontrola: python tests/seo-static.py. Na PR-u pokrenuti i postojeće testove gate alata i SEO browser testa. Nakon objave proveriti HTTP, title, canonical, robots, sitemap i najvažnije adrese na Google Rich Results Test-u.
- Search Console: pratiti indeksiranje, prikaze, CTR, ključne događaje, pozicije i Core Web Vitals. Završni cilj je više relevantnih upita, ne broj meta tagova. Ne generisati lažne gradske poslovnice ni duplirane doorway stranice.
