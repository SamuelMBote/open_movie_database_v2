export default class ExtractObject<C> {
  private extractObject<C>(): { [K in keyof C]: C[K] } {
    const result = {} as Partial<{ [K in keyof C]: C[K] }>;

    Object.entries(this as Record<string, unknown>).forEach(([key, value]) => {
      const publicKey = key as keyof C;
      result[publicKey] = value as unknown as C[typeof publicKey];

    });

    return result as { [K in keyof C]: C[K] };
  }

  get object() {
    return this.extractObject<C>() as C;
  }
}
