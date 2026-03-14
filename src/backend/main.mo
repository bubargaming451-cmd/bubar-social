import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Vlog = {
    id : Nat;
    title : Text;
    youtubeUrl : Text;
    description : Text;
    createdAt : Int;
  };

  type Poem = {
    id : Nat;
    title : Text;
    content : Text;
    category : ?Text;
    createdAt : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  let vlogs = Map.empty<Nat, Vlog>();
  let poems = Map.empty<Nat, Poem>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // State management
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile operations
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Vlog operations
  public shared ({ caller }) func createVlog(id : Nat, title : Text, youtubeUrl : Text, description : Text, createdAt : Int) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create vlogs");
    };

    let vlog : Vlog = {
      id;
      title;
      youtubeUrl;
      description;
      createdAt;
    };

    vlogs.add(id, vlog);
  };

  public shared ({ caller }) func updateVlog(id : Nat, title : Text, youtubeUrl : Text, description : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update vlogs");
    };

    switch (vlogs.get(id)) {
      case (null) { Runtime.trap("Vlog not found") };
      case (?existingVlog) {
        let updatedVlog : Vlog = {
          id;
          title;
          youtubeUrl;
          description;
          createdAt = existingVlog.createdAt;
        };
        vlogs.add(id, updatedVlog);
      };
    };
  };

  public shared ({ caller }) func deleteVlog(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete vlogs");
    };

    if (not vlogs.containsKey(id)) {
      Runtime.trap("Vlog not found");
    };

    vlogs.remove(id);
  };

  public query func getAllVlogs() : async [Vlog] {
    vlogs.values().toArray();
  };

  // Poem operations
  public shared ({ caller }) func createPoem(id : Nat, title : Text, content : Text, category : ?Text, createdAt : Int) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create poems");
    };

    let poem : Poem = {
      id;
      title;
      content;
      category;
      createdAt;
    };

    poems.add(id, poem);
  };

  public shared ({ caller }) func updatePoem(id : Nat, title : Text, content : Text, category : ?Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update poems");
    };

    switch (poems.get(id)) {
      case (null) { Runtime.trap("Poem not found") };
      case (?existingPoem) {
        let updatedPoem : Poem = {
          id;
          title;
          content;
          category;
          createdAt = existingPoem.createdAt;
        };
        poems.add(id, updatedPoem);
      };
    };
  };

  public shared ({ caller }) func deletePoem(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete poems");
    };

    if (not poems.containsKey(id)) {
      Runtime.trap("Poem not found");
    };

    poems.remove(id);
  };

  public query func getAllPoems() : async [Poem] {
    poems.values().toArray();
  };
};
