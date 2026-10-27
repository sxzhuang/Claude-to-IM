import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  validateModelName,
  validateReasoningEffort,
} from '../../lib/bridge/security/validators';

describe('model command validators', () => {
  it('accepts common model identifiers', () => {
    assert.equal(validateModelName('gpt-5.6-sol'), true);
    assert.equal(validateModelName('openai/gpt-5.6_sol:v1'), true);
  });

  it('rejects whitespace and shell metacharacters in model identifiers', () => {
    assert.equal(validateModelName('gpt-5.6 sol'), false);
    assert.equal(validateModelName('gpt-5.6;rm'), false);
  });

  it('accepts only SDK-supported reasoning efforts', () => {
    for (const effort of ['minimal', 'low', 'medium', 'high', 'xhigh', 'max', 'ultra', 'persistent']) {
      assert.equal(validateReasoningEffort(effort), true);
    }
    assert.equal(validateReasoningEffort('extreme'), false);
  });
});
