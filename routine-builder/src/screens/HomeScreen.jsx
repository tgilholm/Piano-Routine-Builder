import PracticeQueue from "../components/PracticeQueue";



export default function HomeScreen() {
    return(
        <main className="home-scroll">
            <PracticeQueue items={routine} onReorder={setRoutine} onEdit={openEdit} />
            {/* <AddBlockCard/> */}
        </main>
    )
}