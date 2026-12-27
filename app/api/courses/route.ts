import { courses, type Course } from "../../../lib/courses";

export async function GET() {
    return Response.json(courses)
}

export async function POST(req: Request) {
    const body = await req.json()
    if (typeof body.title !== "string" || !body.title.trim()) {
        return Response.json(
            { error: "title is Required" },
            { status: 400 }

        );
    }

    const newCourse: Course = {
        id: Math.max(0, ...courses.map((courses) => courses.id)) + 1,
        title: body.title.trim(),
    };
    courses.push(newCourse);

    return Response.json(newCourse, { status: 201 })
};


