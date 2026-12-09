"""Regression checks for repository-relative Markdown link validation."""

from pathlib import Path
import sys
import tempfile
from unittest import TestCase, main
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import validate_skills


class MarkdownLinks(TestCase):
    def test_resolves_paths_before_query_and_fragment(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory).resolve()
            (root / "topic#.md").write_text("# Topic\n", encoding="utf-8")
            guide = root / "guide.md"
            guide.write_text("[Topic](topic%23.md?plain=1#topic)\n", encoding="utf-8")
            with patch.object(validate_skills, "REPO_ROOT", root):
                validate_skills.validate_markdown_links()
                guide.write_text("[Missing](missing.md?plain=1#topic)\n", encoding="utf-8")
                with self.assertRaisesRegex(ValueError, "missing Markdown targets"):
                    validate_skills.validate_markdown_links()


    def test_skips_hidden_paths_but_checks_visible_markdown_directories(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory).resolve()
            hidden = root / ".generated"
            hidden.mkdir()
            (hidden / "ignored.md").write_text("[Missing](unknown.md)\n", encoding="utf-8")
            (root / ".hidden.md").write_text("[Missing](unknown.md)\n", encoding="utf-8")
            with patch.object(validate_skills, "REPO_ROOT", root):
                validate_skills.validate_markdown_links()
                (root / "broken.md").mkdir()
                with self.assertRaisesRegex(ValueError, "expected a regular Markdown file"):
                    validate_skills.validate_markdown_links()


if __name__ == "__main__":
    main()
