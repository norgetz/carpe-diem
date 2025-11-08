import { useState } from 'react'
import './PokemonForm.css'

const PokemonForm = () => {
  const [nome, setNome] = useState('')
  const [tipo, setTipo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [poder, setPoder] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [pokemons, setPokemons] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!nome || !tipo || !descricao || !poder) {
      setErro('🚨 Preencha todos os campos!')
      setMensagem('')
      return
    }

    const novoPokemon = { nome, tipo, descricao, poder }
    setPokemons([...pokemons, novoPokemon])

    setMensagem('🙌 Pokémon cadastrado com sucesso!')
    setErro('')

    setNome('')
    setTipo('')
    setDescricao('')
    setPoder('')
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="pokemon-form">
        <label>📝 Nome do Pokémon</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Ex: Charmander"
        />

        <label>🎲 Tipo</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Selecione...</option>
          <option value="🔥 Fogo">🔥 Fogo</option>
          <option value="💧 Água">💧 Água</option>
          <option value="🌱 Grama">🌱 Grama</option>
          <option value="⚡ Elétrico">⚡ Elétrico</option>
          <option value="🧠 Psíquico">🧠 Psíquico</option>
          <option value="🪨 Pedra">🪨 Pedra</option>
        </select>

        <label>📄 Descrição</label>
        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Descreva o Pokémon..."
        ></textarea>

        <label>💪 Poder (0 a 100)</label>
        <input
          type="number"
          value={poder}
          onChange={(e) => setPoder(e.target.value)}
          min="0"
          max="100"
        />

        <button type="submit">Cadastrar Pokémon</button>
      </form>

      {erro && <p className="erro">{erro}</p>}
      {mensagem && <p className="sucesso">{mensagem}</p>}

      {pokemons.length > 0 && (
        <div className="lista-container">
          <h2>📋 Pokémons Cadastrados</h2>
          <ul>
            {pokemons.map((p, index) => (
              <li key={index}>
                <strong>{p.nome}</strong> ({p.tipo}) — Poder: {p.poder}
                <p>{p.descricao}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default PokemonForm
