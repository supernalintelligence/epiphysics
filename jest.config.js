const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testMatch: [
    '**/__tests__/**/*.[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)'
  ],
  // Git-ignored scratch copies and other work copies are not this checkout's tests.
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/.supernal-local/', '<rootDir>/.worktrees/'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/**/__tests__/**',
  ],
  // Transform ESM modules
  transformIgnorePatterns: [
    'node_modules/(?!(unified|remark-parse|remark-stringify|remark-gfm|rehype|rehype-raw|rehype-sanitize|rehype-slug|unist-util-visit|unist-util-is|micromark|decode-named-character-reference|character-entities|mdast-util|domhandler|domelementtype|domutils|dom-serializer|htmlparser2|entities)/)',
  ],
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
// next/jest puts its own rule first, which skips every package in node_modules, so ours has to replace it.
module.exports = async () => {
  const config = await createJestConfig(customJestConfig)()
  const [ours] = customJestConfig.transformIgnorePatterns
  return { ...config, transformIgnorePatterns: [ours, ...config.transformIgnorePatterns.filter(p => !p.includes('node_modules'))] }
}
