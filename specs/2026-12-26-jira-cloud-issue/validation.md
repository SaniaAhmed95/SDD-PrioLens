# Phase 05 validation

## Automated checks

Run `npm --prefix jira test` after installing dependencies. On 2026-12-26 compilation and all eight tests passed. Coverage includes the fixed GET, authentication header, field type, missing values, zero, null, invalid settings, upstream errors, timeout, redaction, method restrictions and HTML escaping.

## Live check

Pending. No configured local test issue or credentials were available. Mocked results do not establish access to a real site.

1. Follow [local configuration](requirements.md). Use a test issue whose summary and numeric field you can independently inspect.
2. Open the panel and compare key, title and IDEA Value to Jira. A blank field must show Unscored.
3. Refresh and confirm the same values through GET /jira/issue. Verify that no Jira edit was made. Record pass or failure without credentials or customer content.

Automated checks gate the local implementation. Confirm the live read before declaring the roadmap's Jira connection verified.

## Integration checks

The frontend production build and all 36 tests passed. In the IDE browser, Settings > Read Jira issue reached the local reader through Vite and showed the missing configuration instructions with Retry. No live account was used.
