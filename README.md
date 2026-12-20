# MarkerMap

Static bilingual pages for [MarkerMap](https://egormerkushev.ru/markermap/), including [support](https://egormerkushev.ru/markermap/support/) and [privacy](https://egormerkushev.ru/markermap/privacy/).

Serve locally with `python3 -m http.server 8080 --directory website` and open http://localhost:8080/markermap/.

Run **Deploy MarkerMap website** from Actions on main to publish. The FTP environment provides FTP_HOST, FTP_PORT, FTP_USER, FTP_REMOTE_ROOT and the FTP_PASSWORD secret. The workflow only targets /www/egormerkushev.ru/markermap and verifies the published files over HTTPS. It does not delete remote files.

The deployment workflow is adapted from Dreams-Site and 7of10. See licenses/7of10-MIT.txt.
