/** @format */

import { Collection } from 'discord.js';
import { expect, test, vi } from 'vitest';

const answer = vi.hoisted(() => vi.fn());
vi.mock('src/api/llm.ts', () => ({ createLlmResponse: answer }));
vi.mock('src/api/config/llm-config.ts', () => ({
  llmConfig: { chatgpt: { instructions: '', imageDetail: 'low', emojis: ['<:peepoCute:7>'] } },
  withEmojiInstruction: (): string => ''
}));

const { chatgptHandler } = await import('src/handlers/command-handlers/openai.ts');

test('chatgpt shows emotes from the prompt, config and server', async () => {
  answer.mockResolvedValue(':om2: :peepoCute: :WTF:');
  const editReply = vi.fn();
  await chatgptHandler({} as never)(
    {
      user: { id: 'u1' },
      channelId: 'c1',
      guild: { emojis: { cache: new Collection([['9', '<a:WTF:9>']]) } },
      options: {
        get: (name: string) => (name === 'prompt' ? { value: 'what is <:om2:123>' } : null)
      },
      deferReply: vi.fn(),
      editReply
    } as never,
    {} as never
  );
  expect(editReply).toHaveBeenLastCalledWith('<:om2:123> <:peepoCute:7> <a:WTF:9>');
});
