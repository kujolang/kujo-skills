# Markdown link scan performance

The validation walk now skips hidden directories before traversing them. The same visible Markdown files and directory names are checked. Hidden files remain outside the Markdown link check, and skill content validation still checks each installed skill separately.

Ten paired samples checked two visible Markdown files beside a hidden fixture containing 13,800 Markdown paths. On Python 3.10 and Intel macOS, median link validation fell from 1,857.55 ms at baseline e4a9ebd05a3ef56ae14713c0a2b27ad78def38b8 to 1.57 ms. Both revisions accepted the same visible links. This workload measures the effect of pruning a large hidden tree.

Release-readiness and clean temporary-profile installation passed for all 136 skills. The added regression exercises hidden files and directories and a visible directory with a Markdown extension.
