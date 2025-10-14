import ProductCard from '../ProductCard'

export default function ProductCardExample() {
  return (
    <div className="p-6">
      <ProductCard 
        name="MCF G31M"
        application="Marine"
        cycleLife="3600+ cycles"
        temperature="-20°C to +60°C"
        efficiency="90-95%"
        price="$450"
      />
    </div>
  )
}
