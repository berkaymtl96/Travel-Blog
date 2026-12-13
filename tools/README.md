# Updating the Istanbul guides
Add entries to extras.js with a unique id and area slug, side, areaLabel, category, name, description, tip, source and mapUrl. Check the original provider and map pin before publication. Map circles represent areas. For a new area add its centre in guide.js. Use only cleared photographs of the correct location and include imageAlt and photoCredit with the author, file page, licence link and changes. For offers check all exclusions and the actual operator. Record issued registration details and check date before claiming verification.

Edit tools/plan-template.html for trip guide changes. From the repository root run `node tools/build-guides.cjs` to refresh plan.html and all area pages. Review generated changes and remove outdated area pages if renaming. Test the preview before merging.

Edit tools/beyond.json to add destinations, including two map stops and a cleared image with attribution. Run node tools/build-beyond.cjs from the site root. Keep the matching destination names in guide.js for homepage searches.
