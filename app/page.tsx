export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="max-w-xl">
        <h1 className="text-4xl font-bold mb-6">Hello World</h1>
        <h2 className="text-xl font-semibold mb-3">Advantages of Using Claude Code</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Understands and edits code across your entire codebase</li>
          <li>Runs terminal commands, tests, and scripts autonomously</li>
          <li>Handles multi-step tasks with minimal back-and-forth</li>
          <li>Reads and writes files directly without copy-pasting</li>
          <li>Integrates with git for commits, diffs, and pull requests</li>
          <li>Works in your existing editor and terminal environment</li>
          <li>Reasons about architecture and suggests clean solutions</li>
        </ul>
      </div>
    </div>
  );
}
