import { courses, type Course } from "../../../lib/courses";

export async function GET() {
    return Response.json(courses)
}

export async function POST(req: Request) {
    let body;

    try {
        body = await req.json();
    } catch {
        return Response.json(
            { message: "Invalid or empty request body" },
            { status: 400 }
        );
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json(
        { message: "Request body must be a JSON object" },
        { status: 400 }
    );
}

    if (typeof body.title !== "string" || !body.title.trim()) {
        return Response.json(
            { message: "Title is required" },
            { status: 400 }
        );
    }

    const newCourse: Course = {
        id: Math.max(0, ...courses.map((course) => course.id)) + 1,
        title: body.title.trim(),
    };
    courses.push(newCourse);

    return Response.json(newCourse, { status: 201 })
};


