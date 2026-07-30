import { describe, it, expect } from 'vitest';

// A simple version of our logic to test
const getTwitterCount = (text) => {
  let count = text.length;
  const urls = text.match(/(https?:\/\/[^\s]+ )/g) || [];
  urls.forEach(u => count = count - u.length + 23);
  return count;
};

describe('Post Logic Tests', () => {
  it('should count Twitter URLs as exactly 23 characters', () => {
    const longUrl = "https://this-is-a-very-long-url-that-should-be-shortened.com";
    const text = `Check this out: ${longUrl}`;
    
    // "Check this out: " is 16 chars + 23 for URL = 39
    expect(getTwitterCount(text )).toBe(39);
  });
});
