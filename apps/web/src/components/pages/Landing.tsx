import { Link } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";

export default function Landing() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Card>
        <CardHeader>
          <CardTitle>Welcome to Learnato Forum</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Ask questions, share knowledge, and help others learn.</p>
          <div style={{ marginTop: 12 }}>
            <Link to="/post">
              <Button>Go to Posts</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Use the navigation to explore posts and try replies/upvotes.</p>
        </CardContent>
      </Card>
    </div>
  );
}
