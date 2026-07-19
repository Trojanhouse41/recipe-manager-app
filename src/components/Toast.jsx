import { useRecipes } from '../context/RecipeContext';

export default function Toast() {
  const { toast } = useRecipes();

  if (!toast.visible) return null;

  return (
    <div className={`toast ${toast.type}`}>
      {toast.message}
    </div>
  );
}