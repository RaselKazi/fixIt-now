export const reportWorker = {
  async process(payload: unknown): Promise<void> {
    // Process background job.
    void payload;
  },
};
