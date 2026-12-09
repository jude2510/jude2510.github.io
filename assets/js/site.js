---
# One script for the whole site, stitched together at build time from
# _includes/js/. Each block checks for its own elements first, so it is safe
# to load everywhere.
layout: null
---
{% include js/theme-toggle.js %}
{% include js/copy-code.js %}
{% include js/bibtex.js %}
{% include js/pub-filter.js %}
{% include js/prefetch.js %}
