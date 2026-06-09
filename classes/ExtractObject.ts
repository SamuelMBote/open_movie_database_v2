export default class ExtractObject {
  protected extractObject<T extends object>(): { [K in keyof T]: T[K] } {
    const result = {} as Partial<{ [K in keyof T]: T[K] }>;

    Object.entries(this as Record<string, unknown>).forEach(([key, value]) => {
      if (key.startsWith('_')) {
        const publicKey = key.substring(1) as keyof T;
        result[publicKey] = value as unknown as T[typeof publicKey];
      }
    });

    return result as { [K in keyof T]: T[K] };
  }

  get object() {
    return this.extractObject<this>();
  }
}
