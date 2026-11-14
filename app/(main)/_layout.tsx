/** Inactive platform placeholder for Expo Router resolution.
 * The actual navigation lives in the sibling Apple _layout.ios.tsx.
 */
export default function UnsupportedMainLayout():never{
 throw new Error('Native iOS only: the fallback tab navigator has been retired.');
}
