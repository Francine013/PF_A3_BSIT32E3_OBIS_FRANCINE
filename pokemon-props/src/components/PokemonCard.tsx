import type { Pokemon } from '../types';

interface Props {
    pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: Props) {
    return (
        <div style={{
            border: '2px solid #ccc',
            backgroundColor: 'pink',
            color: 'black',
            padding: '40px',
            borderRadius: '16px',
            textAlign: 'center',
            width: '350px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
        }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>{pokemon.name.toUpperCase()}</h2>
            <img
                src={pokemon.imageUrl}
                alt={pokemon.name}
                style={{ width: '150px', height: '150px', objectFit: 'contain' }}
            />
            <div style={{ marginTop: '20px', fontSize: '1.2rem', display: 'flex', justifyContent: 'space-around' }}>
                <p style={{ margin: 0 }}><strong>Height</strong><br />{pokemon.height / 10} m</p>
                <p style={{ margin: 0 }}><strong>Weight</strong><br />{pokemon.weight / 10} kg</p>
            </div>
        </div>
    );
}
