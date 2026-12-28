import { courses } from "../../../../lib/courses";

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(
    req: Request,
    { params }: RouteContext
) {
    const { id } = await params;
    const courseId = Number(id);
    const course = courses.find((course) => course.id === courseId);

    if (!course) {
        return Response.json(
            { message: "Course not found" },
            { status: 404 }
        );
    }

    return Response.json(course);
};

export async function PATCH(
    req: Request,
    { params }: RouteContext
) {
    const { id } = await params;
    const courseId = Number(id);
    const course = courses.find((course) => course.id === courseId);

    if (!course) {
        return Response.json(
            { message: "Course not found" },
            { status: 404 }
        );
    }

    let body;

    try {
        body = await req.json();
    } catch {
        return Response.json(
            { message: "Invalid or empty request body" },
            { status: 400 }
        );
    }

    if (
        body.title !== undefined &&
        (typeof body.title !== "string" || !body.title.trim())
    ) {
        return Response.json(
            { message: "Title must be a non-empty string" },
            { status: 400 }
        );
    }

    if (body.title !== undefined) {
        course.title = body.title.trim();
    }

    return Response.json(course);
}

export async function DELETE(
    req: Request,
    { params }: RouteContext
) {
    const { id } = await params;

    const courseId = Number(id);
    const courseIndex = courses.findIndex((course) => course.id === courseId);

    if (courseIndex === -1) {
        return Response.json(
            { message: "Course not found" },
            { status: 404 }
        );
    }
    courses.splice(courseIndex, 1);
    return new Response(null, { status: 204 });
};



