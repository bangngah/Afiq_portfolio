// Fetch a public collection from Express and unwrap its data array.
export async function getCollection(name, signal) {
  const response = await fetch(`/api/${name}`, { signal });
  if (!response.ok)
    throw new Error(
      'Content is unavailable. Check that the API and MongoDB are running.',
    );
  const body = await response.json();
  return body.data;
}
