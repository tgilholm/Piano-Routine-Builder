import PracticeCard from "./PracticeCard";
import "./PracticeQueue.css";

// used for click-and-drag reordering
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
  useSortable,
} from "@dnd-kit/sortable";

import {
  restrictToVerticalAxis,
  restrictToParentElement,
} from "@dnd-kit/modifiers";

import { CSS } from "@dnd-kit/utilities";
import AddBlockCard from "./AddBlockCard";

/*
wrapper component
- PracticeCard stays "dumb"
- SortableCard can be rearranged in the sortable list
*/
function SortableCard({ item, onEdit }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1, // elements being moved are slightly translucent
  };

  return (
    <div ref={setNodeRef} style={style}>
      <PracticeCard
        item={item}
        onEdit={onEdit}
        handleProperties={{ ...attributes, ...listeners }}
      />
    </div>
  );
}

export default function PracticeQueue({ items, onReorder, onEdit }) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // inline func- when user stops dragging the card, fire this
  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over || active.id == over.id) return;

    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);
    onReorder(arrayMove(items, oldIndex, newIndex)); // move cards
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd /* fires when the card is dropped */}
      modifiers={[restrictToVerticalAxis, restrictToParentElement]}
    >
      <SortableContext
        items={items.map((i) => i.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="practice-queue">
          <div className="sortable-list">
            {items.map((item) => (
              // sortable card per item
              <SortableCard key={item.id} item={item} onEdit={onEdit} />
            ))}
          </div>
          <AddBlockCard key={null}></AddBlockCard>
        </div>
      </SortableContext>
    </DndContext>
  );
}
