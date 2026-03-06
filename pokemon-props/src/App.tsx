import PokemonCard from './components/PokemonCard';
import type { Pokemon } from './types';

interface AppProps {
  pokemonData: Pokemon;
}

export default function App({ pokemonData }: AppProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', backgroundColor: 'black', color: 'white', paddingTop: '50px' }}>
      <h1>Your Pokemon Card</h1>
      <PokemonCard pokemon={pokemonData} />
    </div>
  );
}
